from casecalc.constants_helpers import get_value_from_sheet_by_indices, get_by_city_country, \
    get_value_from_sheet, get_value_from_sheet_no_header
from casecalc.coefficients_constants import get_coefficients
from casecalc.dispersed_heat import get_hdd_rad


def read_param_eff(params, common_params, constants):
    coefficients = get_coefficients(constants)
    efficiency_coefficients = get_effitiency_coefs(constants)
    conversion = coefficients["eta_conv"]
    regulation_eff = efficiency_coefficients["regul_eff"]
    distribution_eff = efficiency_coefficients["distr_eff"]
    emitter_eff = get_value_from_sheet_by_indices(
        constants.heating_dhw["table3"], params["emitter_type"], 2
    )
    solar_fraction = params["solar_perc"]
    generator_eff = get_value_from_sheet_by_indices(
        constants.heating_dhw["table1"], params["burner_type"], 2
    )
    pellet_eff = efficiency_coefficients["pellet_eff"]
    heat_pump_eff = efficiency_coefficients["hp_eff"]
    heat_pump_dhw_eff = efficiency_coefficients["hp_dhw_eff"]
    hdd_rad_params = get_hdd_rad(common_params, constants)
    t_med = efficiency_coefficients["t_base"] - hdd_rad_params["hdd"] / hdd_rad_params["tday"]


def get_effitiency_coefs(constants):
    regul_eff = get_value_from_sheet_no_header(constants.heating_dhw["table4"], 'regulation_mean_efficiency')
    distr_eff = get_value_from_sheet_no_header(constants.heating_dhw["table4"], 'distribution_mean_efficiency')
    pellet_eff = get_value_from_sheet(constants.heating_dhw["table1"], 'heating', 'pellet stove', 'efficiency')
    hp_eff = get_value_from_sheet(constants.heating_dhw["table1"], 'heating', 'heat pump', 'efficiency')
    hp_dhw_eff = get_value_from_sheet(constants.heating_dhw["table2"], 'plant_type', 'heat_pump', 'efficiency')
    t_base = get_value_from_sheet(constants.other_thermal_data, 'description', 'Tb-base temperature for HDD [°C]',
                                  'value')
    p = {
        "regul_eff": regul_eff,
        "distr_eff": distr_eff,
        "pellet_eff": pellet_eff,
        "hp_eff": hp_eff,
        "hp_dhw_eff": hp_dhw_eff,
        "t_base": t_base
    }  # todo: add fixed constants to Constants table and use that JSON param here
    return p
