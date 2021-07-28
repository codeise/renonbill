from itertools import islice
import re
from collections import OrderedDict
from openpyxl import load_workbook


def clean(s):
    if s is None:
        return None
    if isinstance(s, int):
        s = "p" + str(s)
    s = s.lower()
    # Remove invalid characters
    s = re.sub('[^0-9a-zA-Z_]', '', s)
    # Remove leading characters until we find a letter or underscore
    s = re.sub('^[^a-zA-Z_]+', '', s)
    return s


def header_name(s, key_replacements):
    if key_replacements and (s in key_replacements):
        s = key_replacements[s]
    s = clean(s)
    return s


def value(s, value_replacements, nulls_to_empty):
    if s is None and nulls_to_empty:
        s = ''
    if value_replacements and (s in value_replacements):
        s = value_replacements[s]
    return s


def all_empty(row):
    all_empty_values = True
    for row_key in row:
        if row[row_key] is not None and row[row_key] != "":
            all_empty_values = False
            break
    return all_empty_values


def import_standard_table(work_sheet, config):
    json_list = []
    headers = list(map(lambda x: x.value, work_sheet[1]))
    last_non_empty_column_value = {}
    for row in islice(work_sheet.values, 1, work_sheet.max_row):
        json_row = OrderedDict()
        i = 0
        for header in headers:
            if header is None:
                continue
            header_name_v = header_name(header, config.get("key_replacements"))
            value_v = value(row[i], config.get("value_replacements"), config.get("nulls_to_empty", True))
            if value_v is not None and value_v != "":
                last_non_empty_column_value[header_name_v] = value_v
            else:
                if config.get("repeat_column_value").get(header_name_v) is not None:
                    value_v = last_non_empty_column_value[header_name_v]
            json_row[header_name_v] = value_v
            i += 1
        if not all_empty(json_row):
            json_list.append(json_row)
    return json_list


def get_all_constants():
    wb = load_workbook(filename='../../../stuff/excel_app/tools_default_data.xlsx', data_only=True)
    cc_config = {
        "key_replacements": {
            'average daily Solar rad [MJ/m^2] South vert. Wall': 'average_daily'
        }
    }
    td_config = {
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
    vc_config = {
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
    return {
        "city_climate": import_standard_table(wb['City Climate'], cc_config),
        "thermal_data": import_standard_table(wb['Thermal Data'], td_config),
        "variable_costs": import_standard_table(wb['Variable Costs'], vc_config),
    }
