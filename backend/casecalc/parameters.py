from casecalc.constants_helpers import get_value_from_constants_sheet_multi


def validate_case_parameters(params_object):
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


def prepare_pp(constants, pp, report):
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
    hdd = get_value_from_constants_sheet_multi(
        constants.city_climate,
        [("country", "Italy"), ("city", "Roma")],
        "hdd"
    )
    return {
        "loan_amount": loan_amount,
        "bonus": bonus,
        "hdd": hdd,
    }
