import unittest
from backend.casecalc import case_calcs
from backend.casecalc.case_calcs import ValueIsNotNumericError, NumberIsNotPositiveError, SurfaceToVolumeIsLessThanMin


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

    def test_validate_surface_to_volume(self):
        """
            If building type is multistorey or detached house, validate_surface_to_volume calculates a min S/V value and checks S/V value entered by user.
        """
        s_v = case_calcs.validate_suraface_to_volume("apartment", 3.8, 1, 100, 0.35)
        self.assertEquals(s_v, 0.35, "function did not check for S/V value")

        self.assertRaises(SurfaceToVolumeIsLessThanMin, case_calcs.validate_suraface_to_volume,
                          ["multistorey", 3.8, 1, 100, 0.61])
        s_v = case_calcs.validate_suraface_to_volume("multistorey", 3.8, 1, 100, 0.62)
        self.assertEquals(s_v, 0.62, "function did not check for S/V value")

        self.assertRaises(SurfaceToVolumeIsLessThanMin, case_calcs.validate_suraface_to_volume,
                          ["multistorey", 3.8, 1, 200, 0.50])
        s_v = case_calcs.validate_suraface_to_volume("multistorey", 3.8, 1, 200, 0.50)
        self.assertEquals(s_v, 0.50, "function did not check for S/V value")

        self.assertRaises(SurfaceToVolumeIsLessThanMin, case_calcs.validate_suraface_to_volume,
                          ["multistorey", 3.8, 10, 100, 0.37])
        s_v = case_calcs.validate_suraface_to_volume("multistorey", 3.8, 10, 100, 0.38)
        self.assertEquals(s_v, 0.38, "function did not check for S/V value")

        self.assertRaises(SurfaceToVolumeIsLessThanMin, case_calcs.validate_suraface_to_volume,
                          ["multistorey", 2, 1, 100, 0.84])
        s_v = case_calcs.validate_suraface_to_volume("multistorey", 2, 1, 100, 0.85)
        self.assertEquals(s_v, 0.85, "function did not check for S/V value")

        self.assertRaises(SurfaceToVolumeIsLessThanMin, case_calcs.validate_suraface_to_volume,
                          ["detached house", 3.8, 1, 100, 0.61])
        s_v = case_calcs.validate_suraface_to_volume("multistorey", 3.8, 1, 100, 0.62)
        self.assertEquals(s_v, 0.62, "function did not check for S/V value")

        self.assertRaises(SurfaceToVolumeIsLessThanMin, case_calcs.validate_suraface_to_volume,
                          ["detached house", 3.8, 1, 10, 1.37])
        s_v = case_calcs.validate_suraface_to_volume("multistorey", 3.8, 1, 10, 1.38)
        self.assertEquals(s_v, 1.38, "function did not check for S/V value")

