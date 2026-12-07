import json
import os
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path


class CliTest(unittest.TestCase):
    def test_cli_validates_scorecard_mapping_and_runs_demo(self):
        root = Path(__file__).resolve().parents[2]
        environment = dict(os.environ, PYTHONPATH=str(root / "src"))
        with tempfile.TemporaryDirectory() as directory:
            output = Path(directory)
            completed = subprocess.run([sys.executable, "-m", "quartz_intelligence.cli", "demo", "--output", str(output / "runs")], cwd=root, env=environment, capture_output=True, text=True, check=True)
            run = Path(completed.stdout.strip())
            self.assertTrue((run / "dashboard.html").is_file())
            (output / "survey.json").write_text('[{"id":"one","score":5}]', encoding="utf-8")
            config = {"sources": {"scorecard": {"path": "survey.json"}}, "survey_mapping": {"id_column": "id", "nps": {"column": "score", "type": "satisfaction", "minimum": 0, "maximum": 5}}}
            (output / "config.json").write_text(json.dumps(config), encoding="utf-8")
            invalid = subprocess.run([sys.executable, "-m", "quartz_intelligence.cli", "validate", "--config", str(output / "config.json")], cwd=root, env=environment, capture_output=True, text=True)
            self.assertEqual(invalid.returncode, 1)
            self.assertIn("NPS requires", invalid.stderr)


if __name__ == "__main__":
    unittest.main()
