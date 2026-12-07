import unittest

from quartz_intelligence.analysis import survey_metrics


MAPPING = {
    "id_column": "id",
    "nps": {"column": "recommendation", "type": "recommendation", "minimum": 0, "maximum": 10},
    "satisfaction": {"column": "satisfaction", "minimum": 1, "maximum": 5},
}


class SurveyAnalysisTest(unittest.TestCase):
    def test_duplicates_do_not_count_and_small_samples_are_suppressed(self):
        rows = [
            {"id": "a", "recommendation": 10, "satisfaction": 5},
            {"id": "a", "recommendation": 0, "satisfaction": 1},
            {"id": "b", "recommendation": 0, "satisfaction": 3},
            {"id": "c", "recommendation": 10, "satisfaction": 4},
            {"id": "", "recommendation": 10, "satisfaction": 5},
        ]
        result = survey_metrics(rows, MAPPING, 3)
        self.assertEqual(result["quality"]["duplicate_id_rows_excluded"], 2)
        self.assertEqual(result["quality"]["missing_id_rows"], 1)
        self.assertEqual(result["metrics"]["nps"], {"status": "suppressed", "reason": "small_sample"})
        result = survey_metrics(rows, MAPPING, 2)
        self.assertEqual(result["metrics"]["nps"]["value"], 0)
        self.assertEqual(result["metrics"]["nps"]["denominator"], 2)
        self.assertEqual(result["metrics"]["satisfaction"]["value"], 3.5)

    def test_missing_mapping_fields_are_rejected(self):
        with self.assertRaises(ValueError):
            survey_metrics([{"id": "a"}], MAPPING, 2)
        with self.assertRaises(ValueError):
            survey_metrics([{"id": "a"}], {"id_column": "id"}, 2)
        with self.assertRaises(ValueError):
            survey_metrics([], {"id_column": "id", "nps": {"column": "score", "type": "satisfaction", "minimum": 0, "maximum": 5}}, 2)


if __name__ == "__main__":
    unittest.main()
