from casecalc.dispersed_heat import get_hdd_rad


def execute_mc(cases, constants, year):
    index = 0
    mc_output = {}
    noisematrix = {}
    noisematrix_result = {"current": {}, "planned": {}}
    for case in cases:
        index += 1
        hdd_rad = get_hdd_rad(case.common_params, constants)
        if year == 0:
            noise(noisematrix, case)
        else:
            for i in range(1, 51):
                noisematrix_result["current"][i] = noisematrix[case.id, i, case.current_params]
                noisematrix_result["planned"][i] = noisematrix[case.id, i, case.planned_params]
    # somme(VetS(sqDHW_d, sq_d), VetS(sqDHW_p, sq_p), VetS(sqDHW_f, sq_f), VetS(sqDHW_e, sq_e), VetS(sqDHW_s, sq_s), VetS(sVCDHW_f, sVC_f), VetS(sVCDHW_e, sVC_e), sFixCDHW + sFixC)


def param_diff(case, field):
    return case.current_params[field] != case.planned_params[field]


def noise(output, case):
    noise_server(output, case, "wall_thermal_transmittance", False)
    noise_server(output, case, "roof_thermal_transmittance", False)
    noise_server(output, case, "floor_thermal_transmittance", False)
    noise_server(output, case, "floor_area", False)
    noise_server(output, case, "total_surface_area_to_volume_ratio", False)
    noise_server(output, case, "wall_height", False)

    if case.current_params["window_transmittance_value"] != case.planned_params["window_transmittance_value"]:
        noise_server(output, case, "window_transmittance_value", True)
        noise_server(output, case, "sun_factor", True)
        noise_server(output, case, "airchangecoeff", True)
    noise_server(output, case, "window_to_surface_area_ratio", param_diff(case, "window_to_surface_area_ratio"))

    for type in ["wall", "roof", "floor"]:
        if case.current_params[type + "_insulation_check"] != case.planned_params[type + "_insulation_check"]:
            noise_server(output, case, type + "_envelope_thermal_conductivity", True)
            noise_server(output, case, type + "_thickness", True)
        elif case.current_params[type + "_insulation_check"] is True:
            if case.current_params[type + "_envelope_thermal_conductivity"] != \
                    case.planned_params[type + "_envelope_thermal_conductivity"] or \
                    case.current_params[type + "_thickness"] != \
                    case.planned_params[type + "_thickness"]:
                noise_server(output, case, type + "_envelope_thermal_conductivity", True)
                noise_server(output, case, type + "_thickness", True)
            else:
                noise_server(output, case, type + "_envelope_thermal_conductivity", False)
                noise_server(output, case, type + "_thickness", False)
        else:
            noise_server(output, case, type + "_envelope_thermal_conductivity", False)
            noise_server(output, case, type + "_thickness", False)

    if case.current_params["heating_type"] != case.planned_params["heating_type"]:
         pass  # todo call noise_server for patMat 34,35,36 with True
    elif case.current_params["heating_type"] is True:
        if case.current_params["burner_type"] != case.planned_params["burner_type"]:
            pass  # todo call noise_server for parMat 34,35,36 with True
        else:
            pass  # todo call noise_server for parMat 34,35,36 with False
    else:
        pass  # todo call noise_server for parMat 34,35,36 with False

    noise_server(output, case, "emitter_type", param_diff(case, "emitter_type"))

    if case.current_params["solar_check"] != case.planned_params["solar_check"]:
        pass  # todo  call noise_server for parMat 33 with True
    elif case.current_params["solar_check"] is True:
        if case.current_params["solar_perc"] != case.planned_params["solar_perc"]:
            pass  # todo  call noise_server for parMat 33 with True
        else:
            pass  # todo call noise_server for parMat 33 with False
    else:
        pass  # todo  call noise_server for parMat 33 with False

    if case.current_params["DHW_type"] != case.planned_params["DHW_type"]:
         pass  # todo call noise_server for patMat 40, 41, 42 with True
    elif case.current_params["DHW_type"] is True:
        if case.current_params["DHW_burner_type"] != case.planned_params["DHW_burner_type"]:
            pass  # todo call noise_server for parMat 40, 41, 42 with True
        else:
            pass  # todo call noise_server for parMat 40, 41, 42 with False
    else:
        pass  # todo call noise_server for parMat 40, 41, 42 with False

    if case.current_params["DHW_solar_check"] != case.planned_params["DHW_solar_check"]:
        pass  # todo  call noise_server for parMat 39 with True
    elif case.current_params["DHW_solar_check"] is True:
        if case.current_params["DHW_solar_perc"] != case.planned_params["DHW_solar_perc"]:
            pass  # todo  call noise_server for parMat 39 with True
        else:
            pass  # todo call noise_server for parMat 39 with False
    else:
        pass  # todo  call noise_server for parMat 39 with False

    # todo add noise functions for hdd, rad, tday, discount rate, and variable cost

    noise_server(output, case, "he", False)
    noise_server(output, case, "shadow", False)
    noise_server(output, case, "alfa", False)
    noise_server(output, case, "dhw_load", False)
    noise_server(output, case, "eta_conv", False)

    return output


def noise_server(output, case, value_name, changed):
    return 0

