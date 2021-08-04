from casecalc.constants_helpers import get_value_from_constants_sheet_multi, calculate_rad, get_by_city_country, \
    get_value_from_constants_sheet


def fixed_costs_main(user, project, cases, constants):
    report = {}
    pp = project.params
    # start this code is to be moved to UI/React, here is only for reference (except report assignments)
    if bool(int(pp["loan_check"])):
        loan_amount = min(int(pp["loan_amount_%"]) / 100, 1)
    else:
        loan_amount = 0
    report["loan_check"] = int(pp["loan_check"])
    if bool(int(pp["incentives_check"])):
        report["tax_incentive"] = min(int(pp["incentives_amount_%"]) / 100, 1)
    if bool(int(pp["incentives_check"])) and int(pp["incentives_refund_years"]) == 0:
        bonus = min(int(pp["incentives_amount_%"]) / 100, 1)
    else:
        bonus = 0
    report["incentives_check"] = int(pp["incentives_check"])
    # end this code is to be moved to UI/React, here is only for reference (except report assignments)
    value = get_value_from_constants_sheet_multi(
        constants.city_climate,
        [("country", "Italy"), ("city", "Roma")],
        "hdd"
    )
    for case in cases:
        # Call CountryCity(irecord, country_index, city_index), we don't need this as we will pull from db
        # Call writeparam(irecord)
        write_param(case, constants)
        for params in ["current_params", "planned_params"]:
            params_object = getattr(case, params)
            dispersed_heat_result = dispersed_heat(params, params_object, case.common_params, constants)
            x = 1


def dispersed_heat_lateral(common_params, s_tot):
    dispersed_lateral = {}
    if common_params["building_type"] == "multistorey":
        dispersed_lateral["lateral_area"] = s_tot - 2 * common_params["floor_area"]
    elif common_params["building_type"] == "detached house":
        dispersed_lateral["lateral_area"] = s_tot - 2 * common_params["floor_area"]
    elif common_params["building_type"] == "apartment" and common_params["storey_position"] == "top":
        dispersed_lateral["lateral_area"] = s_tot - common_params["floor_area"]
    elif common_params["building_type"] == "apartment" and common_params["storey_position"] == "ground":
        dispersed_lateral["lateral_area"] = s_tot - common_params["floor_area"]
    elif common_params["building_type"] == "apartment" and common_params["storey_position"] == "mid":
        dispersed_lateral["lateral_area"] = s_tot
    return dispersed_lateral


def dispersed_heat(params_name, params, common_params, constants):
    dispersed_heat_params = dispersed_heat_get_params(params, params, common_params, constants)
    s_roof = common_params["floor_area"]
    vol = common_params["floor_area"] * common_params["wall_height"] * common_params["floor_count"]
    vol_risc = vol
    s_netta = common_params["floor_area"] * 0.85
    v_netto = s_netta * (common_params["wall_height"] - 0.3)
    s_tot = common_params["total_surface_area_to_volume_ratio"] * vol_risc
    lateral_params = dispersed_heat_lateral(common_params, s_tot)
    s_win = min(params["window_to_surface_area_ratio"] * common_params["floor_area"], lateral_params["lateral_area"])
    s_wall = lateral_params["lateral_area"] - s_win * common_params["floor_count"]
    s_floor_area = common_params["floor_area"] * common_params["dwelling_count"] * common_params["floor_count"]
    g_v = 0.011 * (0.04 * common_params["floor_area"]) * 3600
    affcoef = get_value_from_constants_sheet(constants.other_thermal_data, 'description', 'Airchangecoeff   [1/h]',
                                             'value')
    g_v_2 = affcoef * v_netto
    
    return []


def dispersed_heat_get_params(params_name, params, common_params, constants):
    country = common_params["country"]
    city = common_params["city"]
    dispersed_heat_params = {}
    rads = calculate_rad(constants.city_climate)
    dispersed_heat_params["country"] = country
    dispersed_heat_params["city"] = city
    dispersed_heat_params["params_type"] = params_name
    dispersed_heat_params["hdd"] = get_by_city_country(constants.city_climate, country, city, "hdd")
    dispersed_heat_params["tday"] = sum(get_by_city_country(rads, country, city, "rad_days"))
    dispersed_heat_params["rad"] = get_by_city_country(rads, country, city, "rad")
    dispersed_heat_params["rad_total"] = get_by_city_country(rads, country, city, "rad_total")
    dispersed_heat_params["uwall"] = 1 / (
            1 / max(common_params["wall_thermal_transmittance"], 0.001) + params["wall_thickness"] /
            params["wall_envelope_thermal_conductivity"])
    dispersed_heat_params["uroof"] = 1 / (
            1 / max(common_params["roof_thermal_transmittance"], 0.001) + params["roof_thickness"] /
            params["roof_envelope_thermal_conductivity"])
    dispersed_heat_params["ufloor"] = 1 / (
            1 / max(common_params["floor_thermal_transmittance"], 0.001) + params["floor_thickness"] /
            params["floor_envelope_thermal_conductivity"])
    return dispersed_heat_params


def write_param(case, constants):
    # todo:
    # if global variable irun is 0 reset all arrays related to monte carlo
    # sensitivity is nonsense and can be ignored
    # If sensitivity <> 1 And irun = 0 Then
    # here we need to reset variaboles related to MC based on irun, which we need to pass as argument if
    # we don't resolve this better by isolating monte carlo from this code
    abs_min = 0.000001
    abs_max = 1000000
    for params in ["current_params", "planned_params"]:
        params_object = getattr(case, params)
        if not bool(params_object["wall_insulation_check"]):
            params_object["wall_thermal_conductivity"] = abs_max
            params_object["wall_thickness"] = abs_min
        if not bool(params_object["roof_insulation_check"]):
            params_object["roof_thermal_conductivity"] = abs_max
            params_object["roof_thickness"] = abs_min
        if not bool(params_object["floor_insulation_check"]):
            params_object["floor_thermal_conductivity"] = abs_max
            params_object["floor_thickness"] = abs_min
        if bool(params_object["solar_check"]):
            params_object["solar_perc"] = max(min(params_object["solar_perc"], 1 - abs_min), abs_min)
        else:
            params_object["solar_perc"] = abs_min
        if bool(params_object["DHW_solar_check"]):
            params_object["DHW_solar_perc"] = max(min(params_object["DHW_solar_perc"], 1 - abs_min), abs_min)
        else:
            params_object["DHW_solar_perc"] = abs_min
        windows_transmittance_value = params_object["window_transmittance_value"]
        params_object["sunfactor"] = windows_transmittance_value ** 3.5 + 10 / windows_transmittance_value ** 3.5 + 25
    # example of taking variable from constants
    # shadow = get_value_from_constants_sheet(constants.other_thermal_data, "description", "shadow", "value")
    hard_coded = {"common_params": {}}  # todo: add fixed constants to Constants table and use that JSON param here
    hard_coded["common_params"]["he"] = 23
    hard_coded["common_params"]["eta_conv"] = 0.5
    # example of taking variable from constants by indices
    # heating_dhw = get_value_from_constants_sheet_by_indices(constants.heating_dhw["table3"], 2, 2)
