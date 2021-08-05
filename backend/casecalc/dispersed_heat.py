from casecalc.constants_helpers import calculate_rad, get_by_city_country, get_value_from_constants_sheet
from casecalc.coefficients_constants import get_coefficients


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
    fixed_constants = get_coefficients(constants)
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
