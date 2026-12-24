"""Unit tests for honest manual QA reporting."""
import importlib.util
from pathlib import Path
import unittest


SPEC = importlib.util.spec_from_file_location(
    "qa_gate", Path(__file__).resolve().parents[1] / "scripts" / "qa_gate.py"
)
gate = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(gate)


SEPARATOR = "-" * 70 + "\n"


class GateEvidenceTests(unittest.TestCase):
    def test_pin_match_is_exact(self):
        self.assertEqual(gate.pillow_pin_status("13.0.0", "13.0.0"), "PASS")
        for actual in ("12.3.0", "13.0.1", None):
            self.assertEqual(gate.pillow_pin_status("13.0.0", actual), "BLOCKED")

    def test_success_with_skip_counts(self):
        result = gate.unittest_summary("test ... ok\n\n" + SEPARATOR + "Ran 40 tests in 1.200s\n\nOK (skipped=1, expected failures=2)\n", 0)
        self.assertEqual(result["status"], "PASS")
        self.assertEqual(result["counts"]["ran"], 40)
        self.assertEqual(result["counts"]["passed"], 37)
        self.assertEqual(result["counts"]["skipped"], 1)
        self.assertEqual(result["counts"]["expected_failures"], 2)

    def test_windows_single_success(self):
        result = gate.unittest_summary(SEPARATOR.replace("\n", "\r\n") + "Ran 1 test in 0.001s\r\n\r\nOK\r\n", 0)
        self.assertEqual(result["status"], "PASS")
        self.assertEqual(result["counts"]["passed"], 1)

    def test_trailing_stdout_and_ambiguous_footer(self):
        footer = SEPARATOR + "Ran 2 tests in 0.010s\n\nOK (skipped=1)\n"
        self.assertEqual(gate.unittest_summary(footer + '{"ok":true}\n', 0)["counts"]["passed"], 1)
        self.assertEqual(gate.unittest_summary(footer + footer, 0)["status"], "FAIL")

    def test_failure_never_invents_passes(self):
        result = gate.unittest_summary(SEPARATOR + "Ran 2 tests in 1.2s\n\nFAILED (failures=3, errors=1)\n", 1)
        self.assertEqual(result["status"], "FAIL")
        self.assertIsNone(result["counts"]["passed"])
        self.assertEqual(result["counts"]["failures"], 3)

    def test_unproven_execution_is_failure(self):
        for output, code in (
            ("no result", 0),
            (SEPARATOR + "Ran 0 tests in 0.001s\n\nOK\n", 0),
            (SEPARATOR + "Ran 1 test in 0.001s\n\nOK (skipped=1)\n", 0),
            (SEPARATOR + "Ran 1 test in 0.001s\n\nOK\n", 1),
            (SEPARATOR + "Ran 1 test in 0.001s\n\nOK (unknown=1)\n", 0),
        ):
            self.assertEqual(gate.unittest_summary(output, code)["status"], "FAIL")


if __name__ == "__main__":
    unittest.main()
