from django.test import SimpleTestCase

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

        self.call_consumi(vitamax, statics, p, vita, report, pub_rating, ui_output, outflag)
        fixed_costs_main(self.project, self.cases, self.constants, report)

    def call_consumi(self, call_time, statics, case_statics, vita, report, pub_rating, ui_output, outflag):
        for year in range(0, call_time + 1):
            # 0: monte_carlo, 0: irun
            consumi(self.project, self.cases, self.constants, 0, year, 0, statics, case_statics, vita,
                    report, pub_rating, ui_output, outflag)


if __name__ == '__main__':
    TestDatabaseCalc.main()
