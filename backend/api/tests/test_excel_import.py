import unittest
from openpyxl import load_workbook
import json
from api.services.excel_import import import_standard_table


class TestExcelImport(unittest.TestCase):
    def setUp(self) -> None:
        self.wb = load_workbook(filename='tools_default_data.xlsx', data_only=True)
        # print(wb.sheetnames)

    def convert_and_print(self, sheet_name, config):
        sheet = self.wb[sheet_name]
        table = import_standard_table(sheet, config)
        j = json.dumps(table)
        print(j)

    def test_import_city_climate(self):
        config = {
            "key_replacements": {
                'average daily Solar rad [MJ/m^2] South vert. Wall': 'average_daily'
            }
        }
        self.convert_and_print('City Climate', config)

    def test_import_thermal_data(self):
        config = {
            "key_replacements": {
                'building type': 'building_type',
                'age': 'building_year',
                'Wall thermal transmittance [W/(m2K)': 'wall_trans',
                'Roof thermal transmittance [W/(m2K)': 'roof_trans',
                'Floor thermal transmittance [W/(m2K)': 'floor_trans',
                'Windows thermal transmittance [W/(m2K)': 'windows_trans',
                'S disp/V': 'disp_v_ratio',
                'Swin/Sfloor': 'win_floor_ratio',
            },
        }
        self.convert_and_print('Thermal Data', config)

    def test_import_variable_costs(self):
        config = {
            "key_replacements": {
                'variation rate \\  year': 'variation_rate_per_year',
            },
            "value_replacements": {
                'electric energy [€/kWh]': 'electric_energy',
                'methane gas   [€/Smc]': 'methane_gas',
                'pellet [€/kg]': 'pellet',
            },
            "repeat_column_value": {
                "country": ""
            }
        }
        self.convert_and_print('Variable Costs', config)

