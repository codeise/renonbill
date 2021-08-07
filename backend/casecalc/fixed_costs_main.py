from casecalc.dispersed_heat import calculate
from casecalc.efficiency import read_param_eff
from casecalc.fixed_costs_inner import calculate_costs
from casecalc.parameters import validate_case_parameters, prepare_pp


def fixed_costs_main(user, project, cases, constants):
    report = {}
    pp = project.params
    # start this code is to be moved to UI/React, here is only for reference (except report assignments)
    pp_params = prepare_pp(constants, pp, report)
    total_costs = {"total_heating_cost": 0, "total_dhw_cost": 0, "cases": []}
    for case in cases:
        # Call CountryCity(irecord, country_index, city_index), we don't need this as we will pull from db
        # Call writeparam(irecord)
        calcs = {}
        for params_type in ["current_params", "planned_params"]:
            calcs[params_type] = {}
            ccalcs = calcs[params_type]
            params = getattr(case, params_type)
            validate_case_parameters(params)  # modifies params
            dispersed_heat_result = calculate(params, case.common_params, constants)
            read_param_eff_result = read_param_eff(params, case.common_params, constants)
            ccalcs["selq_d"] = dispersed_heat_result["q_v"] + dispersed_heat_result["q_w"] + dispersed_heat_result[
                "q_floor"] + dispersed_heat_result["q_roof"] + dispersed_heat_result["q_win"] - dispersed_heat_result[
                                   "qsg"] - dispersed_heat_result["q_is"]
            ccalcs["selq_p"] = ccalcs["selq_d"] / read_param_eff_result["eta_p"]
            ccalcs["selq_f"] = ccalcs["selq_d"] / read_param_eff_result["eta_f"]
            ccalcs["selq_e"] = ccalcs["selq_d"] / read_param_eff_result["eta_e"]
            ccalcs["selq_s"] = ccalcs["selq_d"] / read_param_eff_result["eta_s"]

            ccalcs["selqDHW_p"] = dispersed_heat_result["q_dhw"] / read_param_eff_result["eta_dhw_p"]
            ccalcs["selqDHW_f"] = dispersed_heat_result["q_dhw"] / read_param_eff_result["eta_dhw_f"]
            ccalcs["selqDHW_e"] = dispersed_heat_result["q_dhw"] / read_param_eff_result["eta_dhw_e"]
            ccalcs["selqDHW_s"] = dispersed_heat_result["q_dhw"] / read_param_eff_result["eta_dhw_s"]

        fixed_costs = calculate_costs(
            case.current_params,
            case.planned_params,
            case.common_params,
            constants,
            calcs["planned_params"]["selq_d"],
            report
        )
        case_total_costs = {"case_id": case.id, "heating_cost": fixed_costs["heating_cost"],
                            "dhw_cost": fixed_costs["dhw_cost"],
                            "total_case_cost": fixed_costs["heating_cost"] + fixed_costs["dhw_cost"]}
        total_costs["cases"].append(case_total_costs)
        total_costs["total_heating_cost"] = total_costs["total_heating_cost"] + fixed_costs["heating_cost"]
        total_costs["total_dhw_cost"] = total_costs["total_dhw_cost"] + fixed_costs["dhw_cost"]
        x = 1
