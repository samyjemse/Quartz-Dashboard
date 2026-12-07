import json
import tempfile
import unittest
from pathlib import Path

from quartz_intelligence.sources import inspect_sources, load_config, normalize_date, resolve_entity


class SourceTest(unittest.TestCase):
    def test_dates_are_iso_and_valid(self):
        self.assertEqual(normalize_date("2026-01-02"), "2026-01-02")
        for value in ("01/02/2026", "2026-02-30", "20260102", None):
            with self.assertRaises(ValueError):
                normalize_date(value)

    def test_local_import_statuses_and_duplicates(self):
        with tempfile.TemporaryDirectory() as directory:
            Path(directory, "survey.csv").write_text("id,score\na,0\na,5\n", encoding="utf-8")
            config = {"sources": {"scorecard": {"path": "survey.csv", "id_column": "id"}, "ga4": {"path": "missing.json"}, "figma": {"mode": "api"}}}
            statuses, datasets = inspect_sources(config, directory)
            statuses = {status["source"]: status for status in statuses}
            self.assertEqual(statuses["scorecard"]["duplicate_ids"], 1)
            self.assertEqual(len(datasets["scorecard"]), 2)
            self.assertEqual(statuses["ga4"]["status"], "inaccessible")
            self.assertEqual(statuses["figma"]["status"], "unsupported")
            self.assertEqual(statuses["jira"]["status"], "not_configured")

    def test_csv_preserves_quoted_newlines(self):
        with tempfile.TemporaryDirectory() as directory:
            Path(directory, "data.csv").write_text('id,text\n1,"one\ntwo"\n', encoding="utf-8", newline="")
            _, datasets = inspect_sources({"sources": {"jira": {"path": "data.csv"}}}, directory)
            self.assertEqual(datasets["jira"][0]["text"], "one\ntwo")

    def test_invalid_json_and_config(self):
        with tempfile.TemporaryDirectory() as directory:
            Path(directory, "data.json").write_text("{}", encoding="utf-8")
            config_path = Path(directory, "config.json")
            config_path.write_text(json.dumps({"sources": {"scorecard": {"path": "data.json"}}}), encoding="utf-8")
            config, base = load_config(config_path)
            statuses, datasets = inspect_sources(config, base)
            self.assertEqual(next(status for status in statuses if status["source"] == "scorecard")["reason"], "invalid_format")
            self.assertNotIn("scorecard", datasets)
            config_path.write_text('{"sources": {"unknown": {}}}', encoding="utf-8")
            with self.assertRaises(ValueError):
                load_config(config_path)

    def test_mapping_requires_single_validated_match(self):
        mappings = [{"source": "jira", "source_key": "A", "product_id": "one", "status": "proposed"}]
        self.assertIsNone(resolve_entity("jira", "A", mappings))
        mappings[0]["status"] = "validated"
        self.assertEqual(resolve_entity("jira", "A", mappings), "one")
        mappings.append({"source": "jira", "source_key": "A", "product_id": "two", "status": "validated"})
        self.assertIsNone(resolve_entity("jira", "A", mappings))


if __name__ == "__main__":
    unittest.main()
