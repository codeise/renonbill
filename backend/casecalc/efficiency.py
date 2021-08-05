from casecalc.constants_helpers import get_value_from_constants_sheet_by_indices, get_by_city_country, \
    get_value_from_constants_sheet
from casecalc.coefficients_constants import get_coefficients


def read_param_eff(params_name, params, common_params, constants):
    coefficients = get_coefficients(constants)
    efficiency_coefficients = get_constants(constants)
    conversion = coefficients["eta_conv"]
    regulation_eff = efficiency_coefficients["regul_eff"]
    distribution_eff = efficiency_coefficients["distr_eff"]
    emitter_eff = get_value_from_constants_sheet_by_indices(
        constants.heating_dhw["table3"], params["emitter_type"] + 1, 6
    )
    solar_fraction = params["solar_perc"]
    generator_eff = get_value_from_constants_sheet_by_indices(
        constants.heating_dhw["table1"],params["burner_type"] + 1, 2
    )
    pellet_eff = efficiency_coefficients["pellet_eff"]
    heat_pump_eff = efficiency_coefficients["hp_eff"]
    heat_pump_dhw_eff = efficiency_coefficients["hp_dff_eff"]
    t_med = efficiency_coefficients["t_base"] - get_by_city_country(constants.city_climate, country, city, "hdd") / sum(
        get_by_city_country(rads, country, city, "rad_days"))


def get_constants(constants):
    regul_eff = get_value_from_constants_sheet(constants.heating_dhw["table4"], 'description',
                                               'regulation_mean_efficiency', 'value')
    distr_eff = get_value_from_constants_sheet(constants.heating_dhw["table4"], 'description',
                                               'distribution_mean_efficiency', 'value')
    pellet_eff = get_value_from_constants_sheet(constants.heating_dhw["table1"], 'description', 'pellet stove', 'value')
    hp_eff = get_value_from_constants_sheet(constants.heating_dhw["table1"], 'description', 'heat pump', 'value')
    hp_dhw_eff = get_value_from_constants_sheet(constants.heating_dhw["table2"], 'description', 'heat pump (€/l)',
                                                'value')
    t_base = get_value_from_constants_sheet(constants.other_thermal_data, 'description',
                                            'Tb-base temperature for HDD [°C]', 'value')
    fixed_constants = {
        "regul_eff": regul_eff,
        "distr_eff": distr_eff,
        "pellet_eff": pellet_eff,
        "hp_eff": hp_eff,
        "hp_dhw_eff": hp_dhw_eff,
        "t_base": t_base
    }  # todo: add fixed constants to Constants table and use that JSON param here
    return fixed_constants
