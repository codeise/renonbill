from django.test import SimpleTestCase

from casecalc.core_functions import full_consumi
from casecalc.financial import get_npv_params, get_npv_per_case_params
from casecalc.fixed_costs_main import fixed_costs_main
from casecalc.tests.data_provider import create_user, create_constants, create_project, create_cases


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
        #  call with constants from excel
        self.call_calculation()
        #  load constants from database
        #  call with constants from database

    def call_calculation(self):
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
        self.assertEqual(ui_output["current_params_heating_en_losses"], "208604")
        self.assertEqual(ui_output["current_params_heating_fuel_en_consumption"], "2.84+05")
        self.assertEqual(ui_output["current_params_heating_electric_en_consumption"], "0")
        self.assertEqual(ui_output["current_params_heating_solar_en_consumption"], "0")
        self.assertEqual(ui_output["current_params_heating_primary_en_consumption"], "2.84+05")
        self.assertEqual(ui_output["current_params_heating_fuel_en_bill"], "17940")
        self.assertEqual(ui_output["current_params_heating_electric_en_bill"], "0")
        self.assertEqual(ui_output["current_params_heating_en_bill"], "17940")
        self.assertEqual(ui_output["current_params_dhw_en_losses"], "69910")
        self.assertEqual(ui_output["current_params_dhw_fuel_en_consumption"], "4394")
        self.assertEqual(ui_output["current_params_dhw_electric_en_consumption"], "73074")
        self.assertEqual(ui_output["current_params_dhw_solar_en_consumption"], "4872")
        self.assertEqual(ui_output["current_params_dhw_primary_en_consumption"], "150541")
        self.assertEqual(ui_output["current_params_dhw_fuel_en_bill"], "310")
        self.assertEqual(ui_output["current_params_dhw_electric_en_bill"], "11180")
        self.assertEqual(ui_output["current_params_dhw_en_bill"], "11490")
        self.assertEqual(ui_output["details_heating_current_params_ewall"], "76752")
        self.assertEqual(ui_output["details_heating_current_params_ewwin"], "69486")
        self.assertEqual(ui_output["details_heating_current_params_efloor"], "61653")
        self.assertEqual(ui_output["details_heating_current_params_eroof"], "37867")
        self.assertEqual(ui_output["details_heating_current_params_ev"], "70853")
        self.assertEqual(ui_output["details_heating_current_params_eis"], "-68270")
        self.assertEqual(ui_output["details_heating_current_params_eswin"], "-39737")

        self.assertEqual(ui_output["planned_params_heating_en_losses"], "140492")
        self.assertEqual(ui_output["planned_params_heating_fuel_en_consumption"], "57353")
        self.assertEqual(ui_output["planned_params_heating_electric_en_consumption"], "20978")
        self.assertEqual(ui_output["planned_params_heating_solar_en_consumption"], "43310")
        self.assertEqual(ui_output["planned_params_heating_primary_en_consumption"], "99308")
        self.assertEqual(ui_output["planned_params_heating_fuel_en_bill"], "3325")
        self.assertEqual(ui_output["planned_params_heating_electric_en_bill"], "3210")
        self.assertEqual(ui_output["planned_params_heating_en_bill"], "6535")
        self.assertEqual(ui_output["planned_params_dhw_en_losses"], "69910")
        self.assertEqual(ui_output["planned_params_dhw_fuel_en_consumption"], "46152")
        self.assertEqual(ui_output["planned_params_dhw_electric_en_consumption"], "5906")
        self.assertEqual(ui_output["planned_params_dhw_solar_en_consumption"], "31909")
        self.assertEqual(ui_output["planned_params_dhw_primary_en_consumption"], "57963")
        self.assertEqual(ui_output["planned_params_dhw_fuel_en_bill"], "3258")
        self.assertEqual(ui_output["planned_params_dhw_electric_en_bill"], "904")
        self.assertEqual(ui_output["planned_params_dhw_en_bill"], "4162")
        self.assertEqual(ui_output["details_heating_planned_params_ewall"], "62804")
        self.assertEqual(ui_output["details_heating_planned_params_ewwin"], "73286")
        self.assertEqual(ui_output["details_heating_planned_params_efloor"], "18265")
        self.assertEqual(ui_output["details_heating_planned_params_eroof"], "28975")
        self.assertEqual(ui_output["details_heating_planned_params_ev"], "70853")
        self.assertEqual(ui_output["details_heating_planned_params_eis"], "-68270")
        self.assertEqual(ui_output["details_heating_planned_params_eswin"], "-45421")

        self.assertEqual(ui_output["saved_params_heating_en_losses"], "68113")
        self.assertEqual(ui_output["saved_params_heating_fuel_en_consumption"], "226535")
        self.assertEqual(ui_output["saved_params_heating_electric_en_consumption"], "-20978")
        self.assertEqual(ui_output["saved_params_heating_solar_en_consumption"], "-43309")
        self.assertEqual(ui_output["saved_params_heating_primary_en_consumption"], "184580")
        self.assertEqual(ui_output["saved_params_heating_fuel_en_bill"], "14615")
        self.assertEqual(ui_output["saved_params_heating_electric_en_bill"], "-3210")
        self.assertEqual(ui_output["saved_params_heating_en_bill"], "11405")
        self.assertEqual(ui_output["saved_params_dhw_en_losses"], "0")
        self.assertEqual(ui_output["saved_params_dhw_fuel_en_consumption"], "-41758")
        self.assertEqual(ui_output["saved_params_dhw_electric_en_consumption"], "67168")
        self.assertEqual(ui_output["saved_params_dhw_solar_en_consumption"], "-27037")
        self.assertEqual(ui_output["saved_params_dhw_primary_en_consumption"], "92578")
        self.assertEqual(ui_output["saved_params_dhw_fuel_en_bill"], "-2948")
        self.assertEqual(ui_output["saved_params_dhw_electric_en_bill"], "10277")
        self.assertEqual(ui_output["saved_params_dhw_en_bill"], "7329")
        self.assertEqual(ui_output["details_heating_difference_params_ewall"], "13948")
        self.assertEqual(ui_output["details_heating_difference_params_ewwin"], "-3799")
        self.assertEqual(ui_output["details_heating_difference_params_efloor"], "43388")
        self.assertEqual(ui_output["details_heating_difference_params_eroof"], "8892")
        self.assertEqual(ui_output["details_heating_difference_params_ev"], "0")
        self.assertEqual(ui_output["details_heating_difference_params_eis"], "0")
        self.assertEqual(ui_output["details_heating_difference_params_eswin"], "5684")
        self.assertEqual(ui_output["intervention_cost"], "689154")


if __name__ == '__main__':
    TestDatabaseCalc.main()
