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
        vcs = constants.variable_costs
        vita = min(project.params["time_horizon_years"], get_vita(vcs))
        for year in range(0, vita):
            calc_vc = {}
            vc_e, vc_f = selected_variable_costs(calc_dispersed_eff, calc_vc, case, vcs, year)
            total_cost = fixed_costs["heating_cost"] + fixed_costs["dhw_cost"]
            # italy_discount = get_discount_rate(vcs, "Italy")
            quick_npv(vita, year, vc_f, vc_e, total_cost, pp)
