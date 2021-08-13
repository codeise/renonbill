from casecalc.dispersed_heat import get_transmittance, calculate
from casecalc.efficiency import heating_efficiency
from casecalc.financial import total_investment_costs
from casecalc.fixed_costs_inner import calculate_costs
from casecalc.parameters import validate_case_parameters


def consumi(project, cases, constants, monte_carlo):
    dispersed_heat_values = {}
    sel_variables = {}
    total_sel_variables = {}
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
            if params_type == "current_params":
                sel_variables["current_params"].update(calc_dispersed_eff["current_params"])
            else:
                sel_variables["planned_params"].update(calc_dispersed_eff["planned_params"])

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
