from casecalc.coefficients_constants import get_coefficients
from casecalc.dispersed_heat import get_hdd_rad, get_hhours


# this function only takes planned params, as it calculates planned costs
from casecalc.efficiency import get_effitiency_coefs


def calculate_costs(params, common_params, constants, e_disp):
    hdd_rad_params = get_hdd_rad(common_params, constants)
    coefficients = get_coefficients(constants)
    efficiency_coefficients = get_effitiency_coefs(constants)
    position = common_params["storey_position"]
    ndw = common_params["dwelling_count"]
    s_floor = common_params["floor_area"]
    buildtype = common_params["building_type"]
    nfloor = common_params["floor_count"]
    s_v = common_params["total_surface_area_to_volume_ratio"]
    h = common_params["wall_height"]
    s_winratio = params["window_to_surface_area_ratio"]
    dhw_vol = s_floor * nfloor * coefficients["dhw_load"] * 0.04
    mh2o = 12 / 60
    uisolw = params["wall_envelope_thermal_conductivity"] / params["wall_thickness"]
    uisolr = params["roof_envelope_thermal_conductivity"] / params["roof_thickness"]
    uisolf = params["floor_envelope_thermal_conductivity"] / params["floor_thickness"]
    hdd = hdd_rad_params["hdd"]
    t_base = efficiency_coefficients["t_base"]
    t_min = t_base - 2*hdd / hdd_rad_params["tday"]
    t_base_t_min = (t_base - t_min) / hdd / 1000
    pgen_ = e_disp / ndw * 1000000 / 3600 / get_hhours(hdd) * t_base_t_min
    pgen = int(pgen_ / 5 + 0.5) * 5
    pgen_hp_ = e_disp / ndw * 1000000 / 3600 / 18 * t_base_t_min
    pgen_hp = int(pgen_hp_ / 5 + 1) * 5
    ssun = e_disp / ndw / hdd_rad_params["rad"] / 0.4
    
