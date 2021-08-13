from casecalc.dispersed_heat import get_transmittance, calculate
from casecalc.efficiency import heating_efficiency
from casecalc.financial import total_investment_costs
from casecalc.fixed_costs_inner import calculate_costs
from casecalc.parameters import validate_case_parameters
from casecalc.variable_costs import selected_variable_costs


def consumi(project, cases, constants, monte_carlo, year):
    dispersed_heat_values = {}
    sel_variables = {}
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
    report = {}
    total_costs = {"total_heating_cost": 0, "total_dhw_cost": 0, "cases": []}
    for case in cases:
        validate_case_parameters(case.current_params)
        validate_case_parameters(case.planned_params)

        # TODO According to monte_carlo value. mc_noise and other functions will be implemented here

        dispersed_heat_values[case.id] = {}
        sel_variables = dispersed_heat_values[case.id]

        for params_type in ["current_params", "planned_params"]:
            params = getattr(case, params_type)
            sel_variables[params_type] = calculate(params, case.common_params, constants)
            calc_dispersed_eff = heating_efficiency(case, constants)
            sel_variables[params_type].update(calc_dispersed_eff[params_type])
            tmp_total_sel = total_sel_variables[params_type]
            for tmp in sel_variables[params_type]:
                tmp_total_sel[tmp] = tmp_total_sel[tmp] + sel_variables[params_type][tmp]

            vc_e, vc_f, vc_separated = selected_variable_costs(calc_dispersed_eff, case, constants.variable_costs, year)
            

            fixed_costs = calculate_costs(
                case.current_params,
                case.planned_params,
                case.common_params,
                constants,
                calc_dispersed_eff["planned_params"]["selq_d"],
                report
            )
            total_investment_costs(case, fixed_costs, total_costs)
        x = 1
