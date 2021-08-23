from django.test import SimpleTestCase

from casecalc.core_functions import full_consumi
from casecalc.financial import get_npv_params, get_npv_per_case_params
from casecalc.fixed_costs_main import fixed_costs_main
from casecalc.tests.data_provider import create_user, create_constants, create_project, create_cases

from casecalc.consumi import consumi
from casecalc.variable_costs import get_vita


class TestDatabaseCalc(SimpleTestCase):
    databases = {'default'}
    user = None
    project = None
    cases = []
    constants = None

    @classmethod
    def setUp(cls):
        cls.user = create_user()
        cls.constants = create_constants(cls.user)
        cls.project = create_project(cls.user)
        cls.cases = create_cases(cls.project)

    def tearDown(self) -> None:
        pass

    @classmethod
    def tearDownClass(cls):
        pass

    def test_costifissi(self):
        # first validate some of the imported data
        self.assertEqual(self.user.username, 'admin', "Admin name check")
        self.assertEqual(self.constants.thermal_data[0]['height'], 3.8, "ThermalData[0].height check")

        report = {}
        pub_rating = {}
        ui_output = {}
        p, statics, vita, vcs = get_npv_params(self.constants)
        p = {}
        vitamax = 30
        for case in self.cases:
            p[case.id] = get_npv_per_case_params()
        outflag = 1

        full_consumi(self.project, self.cases, self.constants, vitamax, statics, p, vita, report, pub_rating, ui_output,
                     outflag)
        fixed_costs_main(self.project, self.cases, self.constants, report)


if __name__ == '__main__':
    TestDatabaseCalc.main()
