from django.test import TestCase
from casecalc import case_calcs


class TestCaseCalculations(TestCase):

    def test_area_calculation_is_correct(self):
        """
        calc_area returns area of rectangle
        """
        area = case_calcs.calculate_area(5, 10)
        self.assertEquals(area, 50, "area is calculated correctly")

    def test_volume_calculation_is_correct(self):
        """
        calc_volume returns volume of cube
        """
        area = case_calcs.calc_volume(5)
        self.assertEquals(area, 125, "volume is calculated correctly")
        area = case_calcs.calc_volume(3)
        self.assertEquals(area, 27, "volume is calculated correctly")
        self.assertRaises(Exception, case_calcs.calc_volume, -1)

