from casecalc.dispersed_heat import calculate
from casecalc.newvan import calculate as newvancalc
from casecalc.efficiency import heating_efficiency
from casecalc.financial import total_investment_costs, new_van
from casecalc.fixed_costs_inner import calculate_costs
from casecalc.parameters import validate_case_parameters
from casecalc.variable_costs import selected_variable_costs


def consumi(project, cases, constants, monte_carlo, year):
    dispersed_heat_values = {}
    total_sel_variables = {
        "current_params": {
            "q_win": 0,
            "qsg": 0,
            "q_floor": 0,
            "q_roof": 0,
            "q_v": 0,
            "q_w": 0,
            "q_is": 0,
            "q_dhw": 0,
            "s_floor_area": 0,
            "selq_d": 0,
            "selq_p": 0,
            "selq_f": 0,
            "selq_e": 0,
            "selq_s": 0,
            "selqDHW_d": 0,
            "selqDHW_p": 0,
            "selqDHW_f": 0,
            "selqDHW_e": 0,
            "selqDHW_s": 0
        },
        "planned_params": {
            "q_win": 0,
            "qsg": 0,
            "q_floor": 0,
            "q_roof": 0,
            "q_v": 0,
            "q_w": 0,
            "q_is": 0,
            "q_dhw": 0,
            "s_floor_area": 0,
            "selq_d": 0,
            "selq_p": 0,
            "selq_f": 0,
            "selq_e": 0,
            "selq_s": 0,
            "selqDHW_d": 0,
            "selqDHW_p": 0,
            "selqDHW_f": 0,
            "selqDHW_e": 0,
            "selqDHW_s": 0
        }
    }
    vc_variables = {}
    total_vc_variables = {
        "current_params": {
            "selVC_f": 0,
            "selVC_e": 0,
            "selVCDHW_f": 0,
            "selVCDHW_e": 0
        },
        "planned_params": {
            "selVC_f": 0,
            "selVC_e": 0,
            "selVCDHW_f": 0,
            "selVCDHW_e": 0
        }
    }
    report = {}
    total_costs = {"total_heating_cost": 0, "total_dhw_cost": 0, "cases": []}
    billnew, schurn, sdefau, schurn95, sdefau95 = 0, 0, 0, 0, 0
    for case in cases:
        validate_case_parameters(case.current_params)
        validate_case_parameters(case.planned_params)

        # TODO According to monte_carlo value. mc_noise and other functions will be implemented here

        dispersed_heat_values[case.id] = {}
        tmp_dh_variables = dispersed_heat_values[case.id]
        vc_variables[case.id] = {}
        tmp_vc_variables = vc_variables[case.id]
        for params_type in ["current_params", "planned_params"]:
            params = getattr(case, params_type)

            tmp_dh_variables[params_type] = calculate(params, case.common_params, constants)
            calc_dispersed_eff = heating_efficiency(case, constants)
            tmp_dh_variables[params_type].update(calc_dispersed_eff[params_type])

            tmp_total_sel = total_sel_variables[params_type]
            for tmp in tmp_dh_variables[params_type]:
                tmp_total_sel[tmp] = tmp_total_sel[tmp] + tmp_dh_variables[params_type][tmp]

            vc_e, vc_f, vc_separated = selected_variable_costs(calc_dispersed_eff, case, constants.variable_costs, year)
            tmp_vc_variables[params_type] = vc_separated[params_type]

            tmp_total_vc = total_vc_variables[params_type]
            for tmp in tmp_vc_variables[params_type]:
                tmp_total_vc[tmp] = tmp_total_vc[tmp] + tmp_vc_variables[params_type][tmp]
            x = 1
        if year == 0:
            fixed_costs = calculate_costs(
                case.current_params,
                case.planned_params,
                case.common_params,
                constants,
                calc_dispersed_eff["planned_params"]["selq_d"],
                report
            )
            total_investment_costs(case, fixed_costs, total_costs)
            if monte_carlo == 0:
                billnew = (vc_variables[case.id]["planned_params"]["selVC_f"] +
                           vc_variables[case.id]["planned_params"]["selVC_e"]) + \
                          (vc_variables[case.id]["planned_params"]["selVCDHW_f"] +
                           vc_variables[case.id]["planned_params"]["selVCDHW_e"])
                schurn = schurn + billnew * case.common_params["churn_rate"]
                sdefau = sdefau + billnew * case.common_params["default_churn_rate"]
                schurn95 = schurn95 + billnew * case.common_params["churn_rate_95"]
                sdefau95 = sdefau95 + billnew * case.common_params["default_churn_rate_95"]
        # as in VB code Heating/DHW/Both frame is hidden and always "both" is assumed, we will implement only "both"
        # Call NewVAN(VetS(selVC_f, selVCDHW_f), VetS(selVC_e, selVCDHW_e), FIXC(irecord) + FIXCDHW(irecord),
        # FloArea(irecord), irecord, selection, outflag) ' needs savings  and output on third page
        new_van(vc_f, vc_e, constants, fixed_costs, case, cases, project.params, year)
