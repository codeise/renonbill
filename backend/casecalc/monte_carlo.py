from casecalc.dispersed_heat import get_hdd_rad
from casecalc.variable_costs import get_fuel_cost
from casecalc.variable_costs import get_electric_cost, get_pellet_cost


def execute_mc(cases, constants, year, vitamax):
    index = 0
    noisematrix_result = {"current": {}, "planned": {}}
    noisematrix = {}
    for case in cases:
        noisematrix[case.id] = init_output(case)
        index += 1
        hdd_rad = get_hdd_rad(case.common_params, constants)
        if year == 0:
            noise(constants, noisematrix[case.id], case, hdd_rad, vitamax)
        else:
            for i in range(1, 51):
                noisematrix_result["current"][i] = noisematrix[case.id, i, case.current_params]
                noisematrix_result["planned"][i] = noisematrix[case.id, i, case.planned_params]
    return noisematrix
    # somme(VetS(sqDHW_d, sq_d), VetS(sqDHW_p, sq_p), VetS(sqDHW_f, sq_f), VetS(sqDHW_e, sq_e), VetS(sqDHW_s, sq_s), VetS(sVCDHW_f, sVC_f), VetS(sVCDHW_e, sVC_e), sFixCDHW + sFixC)


def init_output(case):
    output = {
        "common": {
            "confidence": {},
            "changed": {},
            "value": {}
        },
        "curr": {
            "confidence": {},
            "changed": {},
            "value": {}
        },
        "plan": {
            "confidence": {},
            "changed": {},
            "value": {}
        },
    }
    for common_name in case.common_params:
        output["common"]["value"][common_name] = 0
        output["common"]["confidence"][common_name] = 0
        output["common"]["changed"][common_name] = False
    for current_name in case.current_params:
        output["curr"]["value"][current_name] = 0
        output["curr"]["confidence"][current_name] = 0
        output["curr"]["changed"][current_name] = False
    for planned_name in case.planned_params:
        output["plan"]["value"][planned_name] = 0
        output["plan"]["confidence"][planned_name] = 0
        output["plan"]["changed"][planned_name] = False
    return output


def param_diff(case, field):
    return case.current_params[field] != case.planned_params[field]


def noise(constants, output, case, hdd_rad, vitamax):

    change_list = define_changes(case)

    # he -> From coefficients_constants.py
    # shadow -> From coefficients_constants.py
    # alfa -> From coefficients_constants.py
    # dhw-load -> From coefficients_constants.py
    # eta_conv -> From coefficients_constants.py
    # regul_eff -> From efficiency.py line 93
    # distr_eff -> From efficiency.py line 94
    false_fixed = ["wall_thermal_transmittance", "roof_thermal_transmittance", "floor_thermal_transmittance",
                   "floor_area", "total_surface_area_to_volume_ratio", "wall_height", "he", "shadow", "alfa",
                   "dhw_load", "eta_conv", "regul_eff", "distr_eff"]
    for tmp in false_fixed:
        noise_server(output, case, tmp, False)

    noise_server(output, case, "window_transmittance_value", change_list["win_trans_changed"])
    noise_server(output, case, "window_to_surface_area_ratio", change_list["win_ratio_changed"])

    noise_server(output, case, "wall_envelope_thermal_conductivity", change_list["wall_insul_changed"])
    noise_server(output, case, "wall_thickness", change_list["wall_insul_changed"])
    noise_server(output, case, "roof_envelope_thermal_conductivity", change_list["roof_insul_changed"])
    noise_server(output, case, "roof_thickness", change_list["roof_insul_changed"])
    noise_server(output, case, "floor_envelope_thermal_conductivity", change_list["floor_insul_changed"])
    noise_server(output, case, "floor_thickness", change_list["floor_insul_changed"])

    noise_server(output, case, "sun_factor", change_list["win_trans_changed"])  # From parameters.py validate_case_parameters()
    noise_server(output, case, "airchangecoeff", change_list["win_trans_changed"])  # From coefficients_constants.py

    # efficiency.py line 14
    noise_server(output, case, "emitter_eff", change_list["emitter_changed"])

    # This value is set inside parameters.py after line 23
    noise_server(output, case, "solar_frac", change_list["solar_changed"])

    noise_server(output, case, "generator_eff", change_list["heating_changed"])  # from efficiency.py line 16
    noise_server(output, case, "pellet_eff", change_list["heating_changed"])  # from efficiency.py line 95
    noise_server(output, case, "hp_eff", change_list["heating_changed"])  # from efficiency.py line 96

    # This value is set inside parameters.py after line 27
    noise_server(output,case, "DHW_solar_frac", change_list["dhw_solar_changed"])

    noise_server(output, case, "emitter_dhw_eff", change_list["dhw_heating_changed"])  # efficiency.py line 52
    noise_server(output, case, "electric_boiler_dhw_eff", change_list["dhw_heating_changed"])  # efficiency.py line 51
    noise_server(output, case, "hp_dhw_eff", change_list["dhw_heating_changed"])  # efficiency.py line 97

    dr = 0  # todo: dr needs to be changed with discount rate of country of the project
    for i in range(0, vitamax + 1):
        noise_server_hdd(output, i, hdd_rad["hdd"])
        noise_server_rad(output, i, hdd_rad["rad"])
        noise_server_day(output, i, hdd_rad["tday"])
        noise_server_dr(output, i, dr)

    for i in range(0, vitamax + 1):
        noise_server_VC(output,
                        get_fuel_cost(constants.variable_costs, case.common_params["country"], i),
                        "fuel_costs")
        noise_server_VC(output,
                        get_electric_cost(constants.variable_costs, case.common_params["country"], i),
                        "electric_costs")
        noise_server_VC(output,
                        get_pellet_cost(constants.variable_costs, case.common_params["country"], i),
                        "pellet_costs")

    # todo fixed costs needs noise function
    # noise_server_fix in VB code
    return output


def define_changes(case):
    change_list = {
        "win_trans_changed": False,
        "win_ratio_changed": False,
        "wall_insul_changed": False,
        "roof_insul_changed": False,
        "floor_insul_changed": False,
        "heating_changed": False,
        "emitter_changed": False,
        "solar_changed": False,
        "dhw_heating_changed": False,
        "dhw_solar_changed": False
    }
    check_windows(case, change_list)
    check_wall_roof_floor(case, change_list)
    check_heating(case, change_list)
    check_dhw(case, change_list)
    return change_list


def check_dhw(case, change_list):
    if param_diff(case, "DHW_type"):
        change_list["dhw_heating_changed"] = True
    if case.current_params["DHW_type"] == 2 and case.planned_params["DHW_type"] == 2:
        if param_diff(case, "DHW_burner_type"):
            change_list["dhw_heating_changed"] = True
    if param_diff(case, "DHW_solar_check"):
        change_list["dhw_solar_changed"] = True
    if case.current_params["DHW_solar_check"] is True and case.planned_params["DHW_solar_check"] is True:
        if param_diff(case, "DHW_solar_perc"):
            change_list["dhw_solar_changed"] = True


def check_heating(case, change_list):
    if param_diff(case, "heating_type"):
        change_list["heating_changed"] = True
    if case.current_params["heating_type"] is True and case.planned_params["heating_type"] is True:
        if param_diff(case, "burner_type"):
            change_list["heating_changed"] = True
    if param_diff(case, "emitter_type"):
        change_list["emitter_changed"] = True
    if param_diff(case, "solar_check"):
        change_list["solar_changed"] = True
    if case.current_params["solar_check"] is True and case.planned_params["solar_check"] is True:
        if param_diff(case, "solar_perc"):
            change_list["solar_changed"] = True


def check_wall_roof_floor(case, change_list):
    if param_diff(case, "wall_insulation_check"):
        change_list["wall_insul_changed"] = True
    if param_diff(case, "roof_insulation_check"):
        change_list["roof_insul_changed"] = True
    if param_diff(case, "floor_insulation_check"):
        change_list["floor_insul_changed"] = True
    if case.current_params["wall_insulation_check"] is True and case.planned_params["wall_insulation_check"] is True:
        if param_diff(case, "wall_envelope_thermal_conductivity"):
            change_list["wall_insul_changed"] = True
        if param_diff(case, "wall_thickness"):
            change_list["wall_insul_changed"] = True
    if case.current_params["roof_insulation_check"] is True and case.planned_params["roof_insulation_check"] is True:
        if param_diff(case, "roof_envelope_thermal_conductivity"):
            change_list["roof_insul_changed"] = True
        if param_diff(case, "roof_thickness"):
            change_list["roof_insul_changed"] = True
    if case.current_params["floor_insulation_check"] is True and case.planned_params["floor_insulation_check"] is True:
        if param_diff(case, "floor_envelope_thermal_conductivity"):
            change_list["floor_insul_changed"] = True
        if param_diff(case, "floor_thickness"):
            change_list["floor_insul_changed"] = True


def check_windows(case, change_list):
    if param_diff(case, "window_transmittance_value"):
        change_list["win_trans_changed"] = True
    if param_diff(case, "window_to_surface_area_ratio"):
        change_list["win_ratio_changed"] = True


def noise_server(output, case, value_name, changed):
    pass


def noise_server_hdd(output, index, hdd):
    pass


def noise_server_rad(output, index, rad):
    pass


def noise_server_day(output, index, day):
    pass


# dr = discount rate from "Variable Costs" sheet. It can be different for each country
def noise_server_dr(output, index, dr):
    pass


def noise_server_VC(output, variable_cost, name):
    pass


def set_variance(project, output, vitamax):
    geometry_values = ["floor_area", "total_surface_area_to_volume_ratio", "wall_height",
                       "window_to_surface_area_ratio", "shadow"]
    thermal_prop_values = ["wall_thermal_transmittance", "roof_thermal_transmittance", "floor_thermal_transmittance",
                           "window_transmittance_value", "wall_envelope_thermal_conductivity", "wall_thickness",
                           "roof_envelope_thermal_conductivity", "roof_thickness",
                           "floor_envelope_thermal_conductivity", "floor_thickness",
                           "sun_factor", "alfa", "airchangecoeff"]
    efficiency_values = ["eta_conv", "regul_eff", "distr_eff", "emitter_eff", "solar_frac", "generator_eff",
                         "pellet_eff", "hp_eff", "DHW_solar_frac", "emitter_dhw_eff",
                         "electric_boiler_dhw_eff", "hp_dhw_eff"]
    dhw_load_values = ["dhw_load"]
    enviroment_values = ["he"]
    if project.params["geometry_noise_check"]:
        assign_confidence_values(project.params["geometry_confidence"], output, geometry_values)
    if project.params["thermal_prop_noise_check"]:
        assign_confidence_values(project.params["thermal_prop_confidence"], output, thermal_prop_values)
    if project.params["efficiencies_noise_check"]:
        assign_confidence_values(project.params["efficiencies_confidence"], output, efficiency_values)
    if project.params["simplified_DHW_load_noise_check"]:
        assign_confidence_values(project.params["simplified_DHW_load_confidence"], output, dhw_load_values)
    if project.params["environment_noise_check"]:
        assign_confidence_values(project.params["environment_confidence"], output, enviroment_values)
        assign_confidence_values_hdd_rad(project.params["environment_confidence"], output, vitamax)
    if project.params["energy_cost_noise_check"]:
        assign_confidence_values_vc(project.params["energy_cost_confidence"], output, vitamax)
    if project.params["investment_noise_check"]:
        assign_confidence_values_fixed(project.params["investment_confidence"], output)


def assign_confidence_values(conf_value, output, parmat_values):
    cb_95 = conf_value / 100
    for tmp in parmat_values:
        output[tmp]["confidence"] = cb_95
        output[tmp]["changed"] = True


def assign_confidence_values_hdd_rad(conf_value, output, vitamax):
    cb_95 = conf_value / 100
    for i in range(1, vitamax + 1):
        output["hdd"]["confidence"][i] = cb_95
        output["hdd"]["changed"][i] = True
        output["rad"]["confidence"][i] = cb_95
        output["rad"]["changed"][i] = True
        output["tday"]["confidence"][i] = cb_95
        output["tday"]["changed"][i] = True
        output["dr"]["confidence"][i] = cb_95
        output["dr"]["changed"][i] = True


def assign_confidence_values_vc(conf_value, output, vitamax):
    cb_95 = conf_value / 100
    for i in range(0, vitamax + 1):
        output["fuel_cost"]["confidence"][i] = cb_95
        output["fuel_cost"]["changed"][i] = True
        output["electric_cost"]["confidence"][i] = cb_95
        output["electric_cost"]["changed"][i] = True
        output["pellet_cost"]["confidence"][i] = cb_95
        output["pellet_cost"]["changed"][i] = True


def assign_confidence_values_fixed(conf_value, output):
    cb_95 = conf_value / 100
    for i in output["fixed_costs"]:
        i["confidence"]: cb_95
        i["changed"] = True
