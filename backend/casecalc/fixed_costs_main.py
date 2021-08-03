from casecalc.constants_helpers import get_value_from_constants_sheet_multi, calculate_rad, get_by_city_country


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
            dispersed_heat(params_object, case.common_params, constants)


def dispersed_heat(params, common_params, constants):
    dispersed_heat_params = {}
    # HDD_ = parMATHDD(year, curflag) + parMATHDD(year, curflag + 2)
    # RAD_ = parMATRAD(year, curflag) + parMATRAD(year, curflag + 2)
    # TDAY_ = parMATDAY(year, curflag) + parMATDAY(year, curflag + 2)
    rads = calculate_rad(constants.city_climate)
    dispersed_heat_params["rad"] = get_by_city_country(rads["rads"], "Italy", "Roma", "rad")
    dispersed_heat_params["rad_total"] = get_by_city_country(rads["rad_totals"], "Italy", "Roma", "rad_total")
    x = 1
    # Uw_ = 1 / (1 / max(Uw_, 0.001) + thw / kw)
    # Uroof_ = 1 / (1 / max(Uroof_, 0.001) + thr / kr)
    # Ufloor_ = 1 / (1 / max(Ufloor_, 0.001) + thf / kf)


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
        if not bool(int(params_object["wall_insulation_check"])):
            params_object["wall_thermal_conductivity"] = abs_max
            params_object["wall_thickness"] = abs_min
        if not bool(int(params_object["roof_insulation_check"])):
            params_object["roof_thermal_conductivity"] = abs_max
            params_object["roof_thickness"] = abs_min
        if not bool(int(params_object["floor_insulation_check"])):
            params_object["floor_thermal_conductivity"] = abs_max
            params_object["floor_thickness"] = abs_min
        if bool(int(params_object["solar_check"])):
            params_object["solar_perc"] = max(min(float(params_object["solar_perc"]), 1 - abs_min), abs_min)
        else:
            params_object["solar_perc"] = abs_min
        if bool(int(params_object["DHW_solar_check"])):
            params_object["DHW_solar_perc"] = max(min(float(params_object["DHW_solar_perc"]), 1 - abs_min), abs_min)
        else:
            params_object["DHW_solar_perc"] = abs_min
        windows_transmittance_value = float(params_object["window_transmittance_value"])
        params_object["sunfactor"] = windows_transmittance_value ** 3.5 + 10 / windows_transmittance_value ** 3.5 + 25
    # example of taking variable from constants
    # shadow = get_value_from_constants_sheet(constants.other_thermal_data, "description", "shadow", "value")
    hard_coded = {"common_params": {}}  # todo: add fixed constants to Constants table and use that JSON param here
    hard_coded["common_params"]["he"] = 23
    hard_coded["common_params"]["eta_conv"] = 0.5
    # example of taking variable from constants by indices
    # heating_dhw = get_value_from_constants_sheet_by_indices(constants.heating_dhw["table3"], 2, 2)
