from casecalc.constants_helpers import get_value_from_sheet


# example of taking variable from constants
# shadow = get_value_from_constants_sheet(constants.other_thermal_data, "description", "shadow", "value")
# example of taking variable from constants by indices
# heating_dhw = get_value_from_constants_sheet_by_indices(constants.heating_dhw["table3"], 2, 2)
def get_coefficients(constants):
    alfa = get_value_from_sheet(constants.other_thermal_data, 'description', 'alfa (plaster)', 'value')
    shadow = get_value_from_sheet(constants.other_thermal_data, 'description', 'shadow', 'value')
    dhw_load = get_value_from_sheet(constants.other_thermal_data, 'description',
                                    'DHWload  [kg/person /day]   1 person=25 m2', 'value')
    sun_factor = get_value_from_sheet(constants.other_thermal_data, 'description',
                                      'sun factor (glass transmission coeff.)', 'value')
    airchangecoeff = get_value_from_sheet(constants.other_thermal_data, 'description',
                                          'Airchangecoeff   [1/h]',
                                          'value')
    fixed_constants = {
        "rho_air": 1.188,
        "cp_air": 1007,
        "he": 23,
        "dhw_load": dhw_load,
        "cp_water": 4182,
        "eta_conv": 0.5,
        "alfa": alfa,
        "shadow": shadow,
        "sun_factor": sun_factor,
        "airchangecoeff": airchangecoeff
    }  # todo: add fixed constants to Constants table and use that JSON param here
    return fixed_constants
