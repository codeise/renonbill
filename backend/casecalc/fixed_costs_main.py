from casecalc.constants_helpers import get_value_from_constants_sheet_multi, calculate_rad, get_by_city_country, \
    get_value_from_constants_sheet, get_value_from_constants_sheet_by_indices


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
        for params in ["current_params", "planned_params"]:
            params_object = getattr(case, params)
            write_param(params_object)
            dispersed_heat_result = dispersed_heat(params, params_object, case.common_params, constants)
            read_param_eff_result = read_param_eff(params, params_object, case.common_params, constants)
            x = 1


def read_param_eff(params_name, params, common_params, constants):
    fixed_constants = get_fixed_constants(constants)
    conversion = fixed_constants["eta_conv"]
    regulation_eff = fixed_constants["regul_eff"]
    distribution_eff = fixed_constants["distr_eff"]
    emitter_eff = get_value_from_constants_sheet_by_indices(constants.heating_dhw, params["emitter_type"] + 1, 6)
    solar_fraction = params["solar_perc"]
    generator_eff = get_value_from_constants_sheet_by_indices(constants.heating_dhw, params["burner_type"] + 1, 2)
    pellet_eff = fixed_constants["pellet_eff"]
    heat_pump_eff = fixed_constants["hp_eff"]
    heat_pump_dhw_eff = fixed_constants["hp_dff_eff"]
    t_med = fixed_constants["t_base"] - get_by_city_country(constants.city_climate, country, city, "hdd") / sum(get_by_city_country(rads, country, city, "rad_days"))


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
    nfloor = common_params["floor_count"]
    ndw = common_params["dwelling_count"]
    s_floor = common_params["floor_area"]
    wh = common_params["wall_height"]

    dispersed_heat_params = dispersed_heat_get_params(params, params, common_params, constants)
    s_roof = s_floor
    vol = s_floor * wh * nfloor
    vol_risc = vol
    s_netta = s_floor * 0.85
    v_netto = s_netta * (wh - 0.3)
    s_tot = common_params["total_surface_area_to_volume_ratio"] * vol_risc
    lateral_params = dispersed_heat_lateral(common_params, s_tot)
    s_win = min(params["window_to_surface_area_ratio"] * s_floor, lateral_params["lateral_area"])
    s_wall = lateral_params["lateral_area"] - s_win * nfloor
    s_floor_area = s_floor * ndw * nfloor
    g_v = 0.011 * (0.04 * s_floor) * 3600
    airchangecoeff = get_value_from_constants_sheet(constants.other_thermal_data, 'description',
                                                    'Airchangecoeff   [1/h]',
                                                    'value')
    sun_factor = params["sun_factor"]  # intentionally from params and not from fixed_constants
    g_v_2 = airchangecoeff * v_netto
    hdd = dispersed_heat_params["hdd"]
    tday = dispersed_heat_params["tday"]
    rad = dispersed_heat_params["rad"]
    u_win = params["window_transmittance_value"]
    u_w = dispersed_heat_params["uwall"]
    fixed_constants = get_fixed_constants(constants)
    shadow = fixed_constants["shadow"]
    rho_air = fixed_constants["rho_air"]
    cp_air = fixed_constants["cp_air"]
    alfa = fixed_constants["alfa"]
    he = fixed_constants["he"]

    q_v_2 = nfloor * ndw * g_v * rho_air * cp_air * hdd * 24 * 0.000001
    q_v = nfloor * ndw * g_v_2 * rho_air * cp_air * hdd * 24 * 0.000001
    qis = nfloor * ndw * min(5.294 * s_netta - 0.01557 * s_netta ** 2, 450) * tday * 3600 * 24 * 0.000001
    q_win = nfloor * u_win * s_win * ndw * hdd * 3600 * 24 * 0.000001
    qsg = nfloor * shadow * sun_factor * s_win * rad * ndw * 1000000 * 0.000001  # 'throug wins
    q_s = shadow * alfa * s_wall * rad * ndw * 1000000 * 0.000001
    q_w = u_w * s_wall * ndw * hdd * 3600 * 24 * 0.000001 - u_w / he * q_s
    u_floor = common_params["floor_thermal_transmittance"]
    u_roof = common_params["roof_thermal_transmittance"]

    if common_params["building_type"] == "multistorey" or common_params["building_type"] == "detached house":
        qfloor = u_floor * s_floor * ndw * hdd * 3600 * 24 * 0.000001
        qsroof = shadow * rad * alfa * s_roof * ndw * 1000000  # * 0.000001 ' on the roof
        qroof = u_roof * s_roof * ndw * hdd * 3600 * 24 * 0.000001 - u_roof / he * qsroof
    elif common_params["building_type"] == "apartment" and common_params["storey_position"] == "top":
        qsroof = shadow * rad * alfa * s_roof * ndw * 1000000  # * 0.000001 ' on the roof
        qroof = u_roof * s_roof * ndw * hdd * 3600 * 24 * 0.000001 - u_roof / he * qsroof
    elif common_params["building_type"] == "apartment" and common_params["storey_position"] == "ground":
        qfloor = u_floor * s_floor * ndw * hdd * 3600 * 24 * 0.000001

    dhw_load = fixed_constants["dhw_load"]
    cp_water = fixed_constants["cp_water"]
    h_w = q_w * 1000000 / (hdd * ndw * 3600 * 24)
    h_win = q_win * 1000000 / (hdd * ndw * 3600 * 24)
    h_v = q_v * 1000000 / (hdd * ndw * 3600 * 24)
    h_v_2 = q_v_2 * 1000000 / (hdd * ndw * 3600 * 24)
    q_dhw = nfloor * ndw * (0.04 * s_floor) * dhw_load * cp_water * (45 - 15) * 365 * 0.000001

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


def get_fixed_constants(constants):
    # example of taking variable from constants
    # shadow = get_value_from_constants_sheet(constants.other_thermal_data, "description", "shadow", "value")
    # example of taking variable from constants by indices
    # heating_dhw = get_value_from_constants_sheet_by_indices(constants.heating_dhw["table3"], 2, 2)

    alfa = get_value_from_constants_sheet(constants.other_thermal_data, 'description', 'alfa (plaster)', 'value')
    shadow = get_value_from_constants_sheet(constants.other_thermal_data, 'description', 'shadow', 'value')
    dhw_load = get_value_from_constants_sheet(constants.other_thermal_data, 'description',
                                              'DHWload  [kg/person /day]   1 person=25 m2', 'value')
    sun_factor = get_value_from_constants_sheet(constants.other_thermal_data, 'description',
                                                'sun factor (glass transmission coeff.)', 'value')
    regul_eff = get_value_from_constants_sheet(constants.heating_dhw, 'description',
                                               'regulation: mean efficiency', 'value')
    distr_eff = get_value_from_constants_sheet(constants.heating_dhw, 'description',
                                               'distribution: mean efficiency', 'value')
    pellet_eff = get_value_from_constants_sheet(constants.heating_dhw, 'description', 'pellet stove', 'value')
    hp_eff = get_value_from_constants_sheet(constants.heating_dhw, 'description', 'heat pump', 'value')
    hp_dhw_eff = get_value_from_constants_sheet(constants.heating_dhw, 'description', 'heat pump (€/l)', 'value')
    t_base = get_value_from_constants_sheet(constants.heating_dhw, 'description',
                                               'Tb-base temperature for HDD [°C]', 'value')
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
        "regul_eff": regul_eff,
        "distr_eff": distr_eff,
        "pellet_eff": pellet_eff,
        "hp_eff": hp_eff,
        "hp_dhw_eff": hp_dhw_eff,
        "t_base": t_base
    }  # todo: add fixed constants to Constants table and use that JSON param here
    return fixed_constants


def write_param(params_object):
    # todo:
    # if global variable irun is 0 reset all arrays related to monte carlo
    # sensitivity is nonsense and can be ignored
    # If sensitivity <> 1 And irun = 0 Then
    # here we need to reset variaboles related to MC based on irun, which we need to pass as argument if
    # we don't resolve this better by isolating monte carlo from this code
    abs_min = 0.000001
    abs_max = 1000000
    if not bool(params_object["wall_insulation_check"]):
        params_object["wall_envelope_thermal_conductivity"] = abs_max
        params_object["wall_thickness"] = abs_min
    if not bool(params_object["roof_insulation_check"]):
        params_object["roof_envelope_thermal_conductivity"] = abs_max
        params_object["roof_thickness"] = abs_min
    if not bool(params_object["floor_insulation_check"]):
        params_object["floor_envelope_thermal_conductivity"] = abs_max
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
    params_object["sun_factor"] = (windows_transmittance_value ** 3.5 + 10) / (windows_transmittance_value ** 3.5 + 25)
