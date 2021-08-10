from casecalc.efficiency import heating_efficiency
from casecalc.financial import quick_npv, total_investment_costs
from casecalc.fixed_costs_inner import calculate_costs
from casecalc.parameters import prepare_pp
from casecalc.variable_costs import get_vita, selected_variable_costs


def fixed_costs_main(user, project, cases, constants):
    report = {}
    pp = project.params
    prepare_pp(constants, pp, report)
    total_costs = {"total_heating_cost": 0, "total_dhw_cost": 0, "cases": []}
    for case in cases:
        # Call writeparam(irecord)
        calc_dispersed_eff = heating_efficiency(case, constants)
        fixed_costs = calculate_costs(
            case.current_params,
            case.planned_params,
            case.common_params,
            constants,
            calc_dispersed_eff["planned_params"]["selq_d"],
            report
        )
        total_investment_costs(case, fixed_costs, total_costs)
        # italy_discount = get_discount_rate(vcs, "Italy")
        npv_values = quick_npv(case, calc_dispersed_eff, constants, fixed_costs, pp)
        
