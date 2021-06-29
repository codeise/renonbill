import unittest
from backend.casecalc import case_calcs
from backend.casecalc.case_calcs import ValueIsNotNumericError, NumberIsNotPositiveError


class MyTestCase(unittest.TestCase):
    def test_validate_value(self):
        """
        validate_value validates given value
        """

        self.assertRaises(ValueIsNotNumericError, case_calcs.validate_value, "not valid")
        self.assertRaises(NumberIsNotPositiveError, case_calcs.validate_value, -5)
        self.assertRaises(NumberIsNotPositiveError, case_calcs.validate_value, -1)

        tmp = case_calcs.validate_value(0)
        self.assertEquals(tmp, 0, "Entered value is valid and function return that value")
        tmp = case_calcs.validate_value(1)
        self.assertEquals(tmp, 1, "Entered value is valid and function return that value")
        tmp = case_calcs.validate_value(5)
        self.assertEquals(tmp, 5, "Entered value is valid and function return that value")
