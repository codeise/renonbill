import unittest
from openpyxl import load_workbook
from api.services.excel_import import import_city_list


class TestExcelImport(unittest.TestCase):
    def test_excel_import(self):
        wb = load_workbook(filename='tools_default_data.xlsx')
        print(wb.sheetnames)
        city_climate = wb['City Climate']
        j = import_city_list(city_climate)
        print(j)
