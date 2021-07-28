import os
import django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "backend.settings")
django.setup()

from api.services.constants import import_constants
from api.models import Project, Case, Constants
from api.services.excel_import import get_all_constants
from django.contrib.auth.models import User
from django.test import TestCase


class TestDatabeseCalc(TestCase):
    databases = {'default'}
    user = None
    project = None
    cases = []
    constants = None

    @classmethod
    def setUp(cls):
        cls.user = User.objects.create(username='admin', email='admin@admin.com', password='Renon303',
                                       is_superuser=True)
        cls.constants = import_constants(cls.user.id, '../../../stuff/excel_app/tools_default_data.xlsx')
        cls.project = Project.objects.create(name='TestProject', params={}, user_id=cls.user.id)
        cls.cases.append(
            Case.objects.create(project_id=cls.project.id,
                                common_params={"mode": "0", "dwelling_count": "2", "floor_count": "1",
                                               "country": "Italy", "city": "Roma", "building_type": "apartment",
                                               "building_year": "1991-2005", "floor_area": "115",
                                               "storey_position": "mid", "wall_thermal_transmittance": "0.58",
                                               "roof_thermal_transmittance": "0.66",
                                               "floor_thermal_transmittance": "0.7",
                                               "total_surface_area_to_volume_ratio": "0.47", "wall_height": "3.15",
                                               "manuel_cost_check": "", "manual_inserted_costs": "",
                                               "discount_rate": "0.08", "churn_rate": "0", "churn_rate_95": "0",
                                               "default_churn_rate": "0", "default_churn_rate_95": "0",
                                               "envelope_auto_check": "0", "non_energy_benefit_weight_1": "1",
                                               "non_energy_benefit_weight_2": "1", "non_energy_benefit_weight_3": "1",
                                               "non_energy_benefit_weight_4": "1", "non_energy_benefit_weight_5": "1",
                                               "non_energy_benefit_weight_6": "1", "non_energy_benefit_weight_7": "1",
                                               "non_energy_benefit_rating_1": "0.212897122104556",
                                               "non_energy_benefit_rating_2": "0.693075350199896",
                                               "non_energy_benefit_rating_3": "0.232703634754479",
                                               "non_energy_benefit_rating_4": "0.826746421704764",
                                               "non_energy_benefit_rating_5": "0",
                                               "non_energy_benefit_rating_6": "1",
                                               "non_energy_benefit_rating_7": "0.826746421704764",
                                               "end_dwelling_data": ""},
                                planned_params={"heating_type": "3", "burner_type": "1", "emitter_type": "4",
                                                "solar_check": "0", "solar_perc": "0", "DHW_type": "3",
                                                "DHW_burner_type": "1", "DHW_solar_check": "0", "DHW_solar_perc": "0",
                                                "wall_insulation_check": "-1", "roof_insulation_check": "-1",
                                                "floor_insulation_check": "-1", "wall_thermal_conductivity": "0.05",
                                                "wall_thickness": "0.13", "roof_thermal_conductivity": "0.02",
                                                "roof_thickness": "0.07", "floor_thermal_conductivity": "0.04",
                                                "floor_thickness": "0.09", "window_flag": "",
                                                "window_transmittance_value": "3.6",
                                                "window_to_surface_area_ratio": "0.1"},
                                current_params={"heating_type": "1", "burner_type": "2", "emitter_type": "1",
                                                "solar_check": "0", "solar_perc": "0", "DHW_type": "0",
                                                "DHW_burner_type": "1", "DHW_solar_check": "0", "DHW_solar_perc": "0",
                                                "wall_insulation_check": "0", "roof_insulation_check": "0",
                                                "floor_insulation_check": "0", "wall_thermal_conductivity": "0.03",
                                                "wall_thickness": "0.1", "roof_thermal_conductivity": "0.03",
                                                "roof_thickness": "0.1", "floor_thermal_conductivity": "0.03",
                                                "floor_thickness": "0.1", "window_flag": "",
                                                "window_transmittance_value": "4.9",
                                                "window_to_surface_area_ratio": "0.08"}))
        cls.cases.append(
            Case.objects.create(project_id=cls.project.id,
                                common_params={"mode": "0", "dwelling_count": "5", "floor_count": "8",
                                               "country": "Italy", "city": "Torino", "building_type": "multistorey",
                                               "building_year": ">2005", "floor_area": "90",
                                               "storey_position": "--", "wall_thermal_transmittance": "0.78",
                                               "roof_thermal_transmittance": "0.84",
                                               "floor_thermal_transmittance": "0.88",
                                               "total_surface_area_to_volume_ratio": "0.6", "wall_height": "2.97",
                                               "manuel_cost_check": "", "manual_inserted_costs": "",
                                               "discount_rate": "0.05", "churn_rate": "0.11", "churn_rate_95": "0.05",
                                               "default_churn_rate": "0.08", "default_churn_rate_95": "0.09",
                                               "envelope_auto_check": "0", "non_energy_benefit_weight_1": "2",
                                               "non_energy_benefit_weight_2": "4", "non_energy_benefit_weight_3": "5",
                                               "non_energy_benefit_weight_4": "5", "non_energy_benefit_weight_5": "3",
                                               "non_energy_benefit_weight_6": "4", "non_energy_benefit_weight_7": "7",
                                               "non_energy_benefit_rating_1": "0.499984740745262",
                                               "non_energy_benefit_rating_2": "0.499984740745262",
                                               "non_energy_benefit_rating_3": "0.499984740745262",
                                               "non_energy_benefit_rating_4": "0.499984740745262",
                                               "non_energy_benefit_rating_5": "0.499984740745262",
                                               "non_energy_benefit_rating_6": "0.499984740745262",
                                               "non_energy_benefit_rating_7": "0.499984740745262",
                                               "end_dwelling_data": ""},
                                planned_params={"heating_type": "3", "burner_type": "1", "emitter_type": "2",
                                                "solar_check": "-1", "solar_perc": "0.4", "DHW_type": "2",
                                                "DHW_burner_type": "1", "DHW_solar_check": "-1", "DHW_solar_perc": "0.4",
                                                "wall_insulation_check": "-1", "roof_insulation_check": "-1",
                                                "floor_insulation_check": "-1", "wall_thermal_conductivity": "0.03",
                                                "wall_thickness": "0.13", "roof_thermal_conductivity": "0.05",
                                                "roof_thickness": "0.05", "floor_thermal_conductivity": "0.06",
                                                "floor_thickness": "0.12", "window_flag": "",
                                                "window_transmittance_value": "3.4",
                                                "window_to_surface_area_ratio": "0.07"},
                                current_params={"heating_type": "2", "burner_type": "1", "emitter_type": "1",
                                                "solar_check": "0", "solar_perc": "0", "DHW_type": "1",
                                                "DHW_burner_type": "1", "DHW_solar_check": "0", "DHW_solar_perc": "0",
                                                "wall_insulation_check": "-1", "roof_insulation_check": "0",
                                                "floor_insulation_check": "0", "wall_thermal_conductivity": "0.02",
                                                "wall_thickness": "0.09", "roof_thermal_conductivity": "0.04",
                                                "roof_thickness": "0.12", "floor_thermal_conductivity": "0.015",
                                                "floor_thickness": "0.14", "window_flag": "",
                                                "window_transmittance_value": "3.85",
                                                "window_to_surface_area_ratio": "0.06"}))
        cls.cases.append(
            Case.objects.create(project_id=cls.project.id,
                                common_params={"mode": "0", "dwelling_count": "6", "floor_count": "1",
                                               "country": "Italy", "city": "Milano", "building_type": "detached house",
                                               "building_year": "1946-1960", "floor_area": "125",
                                               "storey_position": "--", "wall_thermal_transmittance": "0.7",
                                               "roof_thermal_transmittance": "0.83",
                                               "floor_thermal_transmittance": "0.85",
                                               "total_surface_area_to_volume_ratio": "0.8", "wall_height": "3.4",
                                               "manuel_cost_check": "", "manual_inserted_costs": "",
                                               "discount_rate": "0.11", "churn_rate": "0", "churn_rate_95": "0.15",
                                               "default_churn_rate": "0", "default_churn_rate_95": "0.12",
                                               "envelope_auto_check": "0", "non_energy_benefit_weight_1": "6",
                                               "non_energy_benefit_weight_2": "5", "non_energy_benefit_weight_3": "1",
                                               "non_energy_benefit_weight_4": "7", "non_energy_benefit_weight_5": "2",
                                               "non_energy_benefit_weight_6": "3", "non_energy_benefit_weight_7": "3",
                                               "non_energy_benefit_rating_1": "0.227729117709891",
                                               "non_energy_benefit_rating_2": "0.22278511917478",
                                               "non_energy_benefit_rating_3": "0.777245399334696",
                                               "non_energy_benefit_rating_4": "0.188146610919523",
                                               "non_energy_benefit_rating_5": "0.757438886684774",
                                               "non_energy_benefit_rating_6": "0.78713339640492",
                                               "non_energy_benefit_rating_7": "0.876247444074831",
                                               "end_dwelling_data": ""},
                                planned_params={"heating_type": "2", "burner_type": "1", "emitter_type": "5",
                                                "solar_check": "0", "solar_perc": "0", "DHW_type": "1",
                                                "DHW_burner_type": "1", "DHW_solar_check": "-1", "DHW_solar_perc": "0.7",
                                                "wall_insulation_check": "-1", "roof_insulation_check": "-1",
                                                "floor_insulation_check": "-1", "wall_thermal_conductivity": "0.02",
                                                "wall_thickness": "0.05", "roof_thermal_conductivity": "0.06",
                                                "roof_thickness": "0.07", "floor_thermal_conductivity": "0.04",
                                                "floor_thickness": "0.14", "window_flag": "",
                                                "window_transmittance_value": "3.5",
                                                "window_to_surface_area_ratio": "0.11"},
                                current_params={"heating_type": "1", "burner_type": "5", "emitter_type": "1",
                                                "solar_check": "0", "solar_perc": "0", "DHW_type": "1",
                                                "DHW_burner_type": "1", "DHW_solar_check": "-1", "DHW_solar_perc": "0.4",
                                                "wall_insulation_check": "0", "roof_insulation_check": "-1",
                                                "floor_insulation_check": "0", "wall_thermal_conductivity": "0.05",
                                                "wall_thickness": "0.07", "roof_thermal_conductivity": "0.06",
                                                "roof_thickness": "0.8", "floor_thermal_conductivity": "0.02",
                                                "floor_thickness": "0.13", "window_flag": "",
                                                "window_transmittance_value": "4.1",
                                                "window_to_surface_area_ratio": "0.08"}))

    @classmethod
    def tearDown(cls):
        pass

    def test_validate_value(self):
        self.assertEqual(self.user.username, 'admin', "Admin name check")
        self.assertEqual(self.constants.thermal_data[0]['height'], 3.8, "ThermalData[0].height check")


if __name__ == '__main__':
    TestDatabeseCalc.main()
