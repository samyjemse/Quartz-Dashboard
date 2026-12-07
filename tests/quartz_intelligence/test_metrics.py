import unittest

from quartz_intelligence.metrics import nps, satisfaction


class MetricsTest(unittest.TestCase):
    def test_nps_uses_only_valid_integer_responses(self):
        result = nps([10, "9", 7, 6, "", None, 11, 9.5, "invalid"], question_type="recommendation", minimum=0, maximum=10)
        self.assertEqual(result["value"], 25)
        self.assertEqual(result["denominator"], 4)
        self.assertEqual(result["invalid"], 3)
        self.assertEqual(result["missing"], 2)

    def test_nps_requires_compatible_question_and_scale(self):
        for question_type, maximum in [("satisfaction", 10), ("recommendation", 5)]:
            with self.assertRaises(ValueError):
                nps([5], question_type=question_type, minimum=0, maximum=maximum)

    def test_satisfaction_distinguishes_zero_from_missing(self):
        result = satisfaction([0, "", None, 4, 9], minimum=0, maximum=5)
        self.assertEqual(result["value"], 2)
        self.assertEqual(result["denominator"], 2)
        self.assertEqual(result["invalid"], 1)
        self.assertEqual(result["missing"], 2)
        self.assertIsNone(satisfaction([None, ""], minimum=0, maximum=5)["value"])


if __name__ == "__main__":
    unittest.main()
