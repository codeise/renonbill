from django.test import SimpleTestCase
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
        vc = self.constants.variable_costs
        fixed_costs_main(self.project, self.cases, self.constants)
        vita = min(20, get_vita(vc))
        for year in range(0, vita + 1):
            statics = {}
            consumi(self.project, self.cases, self.constants, 0, year, 0)  # 0: monte_carlo, 0: year, 0: irun


if __name__ == '__main__':
    TestDatabaseCalc.main()
