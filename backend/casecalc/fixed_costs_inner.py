from casecalc.coefficients_constants import get_coefficients
from casecalc.constants_helpers import get_fixed_cost_from_sheet, get_fixed_cost_by_key_from_sheet, is_number
from casecalc.dispersed_heat import get_hdd_rad, get_hhours, lateral

# this function only takes planned params, as it calculates planned costs
from casecalc.efficiency import get_effitiency_coefs


def calculate_costs(current_params, planned_params, common_params, constants, e_disp):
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
    s_winratio = planned_params["window_to_surface_area_ratio"]
    dhw_vol = s_floor * nfloor * coefficients["dhw_load"] * 0.04
    mh2o = 12 / 60
    uisolw = planned_params["wall_envelope_thermal_conductivity"] / planned_params["wall_thickness"]
    uisolr = planned_params["roof_envelope_thermal_conductivity"] / planned_params["roof_thickness"]
    uisolf = planned_params["floor_envelope_thermal_conductivity"] / planned_params["floor_thickness"]
    hdd = hdd_rad_params["hdd"]
    t_base = efficiency_coefficients["t_base"]
    t_min = t_base - 2 * hdd / hdd_rad_params["tday"]
    t_base_t_min = (t_base - t_min) / hdd / 1000
    pgen_ = e_disp / ndw * 1000000 / 3600 / get_hhours(hdd) * t_base_t_min
    pgen = int(pgen_ / 5 + 0.5) * 5
    pgen_hp_ = e_disp / ndw * 1000000 / 3600 / 18 * t_base_t_min
    pgen_hp = int(pgen_hp_ / 5 + 1) * 5
    ssun = e_disp / ndw / hdd_rad_params["rad"] / 0.4

    pgen_dhw = mh2o * coefficients["cp_water"] * (45 - 15) / 1000
    e_dhw = ndw * dhw_vol * coefficients["cp_water"] * (45 - 15) * 365 * 0.000001
    s_sun_dhw = e_dhw / ndw / hdd_rad_params["rad_total"] / 0.4

    sr_ = s_floor
    sf_ = s_floor
    vol_ = h * s_floor * nfloor
    s_tot_ = s_v * vol_
    lateral_params = lateral(common_params, s_tot_)
    s_lat = lateral_params["lateral_area"]
    swin_ = min(s_floor * s_winratio * nfloor, s_lat)
    sw_ = s_lat

    if current_params["heating_type"] != planned_params["heating_type"] or \
            current_params["burner_type"] != planned_params["burner_type"]:
        if planned_params["heating_type"] == 1:
            burner_type = planned_params["burner_type"]
            cost = get_fixed_cost_from_sheet(constants.heating_dhw["table1"], burner_type) * max(15, pgen)
        elif planned_params["heating_type"] == 2:
            cost = get_fixed_cost_by_key_from_sheet(constants.heating_dhw["table1"], "heating", "pellet stove") \
                   * max(15, pgen)
        elif planned_params["heating_type"] == 3:
            cost = get_fixed_cost_by_key_from_sheet(constants.heating_dhw["table1"], "heating", "heat pump") \
                   * max(15, pgen_hp)

    if current_params["emitter_type"] != planned_params["emitter_type"]:
        if planned_params["emitter_type"] == 2 and current_params["emitter_type"] == 1:
            cost1 = (get_fixed_cost_from_sheet(constants.heating_dhw["table3"], planned_params["emitter_type"])
                     - get_fixed_cost_from_sheet(constants.heating_dhw["table3"], current_params["emitter_type"])) \
                    * pgen
        else:
            cost1 = get_fixed_cost_from_sheet(constants.heating_dhw["table3"], planned_params["emitter_type"]) * pgen

    solar_perc = current_params["solar_perc"]
    if not is_number(solar_perc):
        solar_perc = 0

    if bool(planned_params["solar_check"]):
        cost2 = get_fixed_cost_by_key_from_sheet(constants.heating_dhw["table1"], "heating", "solar_heating") \
                * ssun * max(0, (planned_params["solar_perc"] - solar_perc))
