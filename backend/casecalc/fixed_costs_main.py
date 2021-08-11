from casecalc.efficiency import heating_efficiency
from casecalc.financial import quick_npv, total_investment_costs
from casecalc.fixed_costs_inner import calculate_costs
from casecalc.parameters import prepare_pp


def fixed_costs_main(user, project, cases, constants):
    costifissi_values = {}
    proj_target = {}
    report = {}
    pp = project.params
    prepare_pp(constants, pp, report)
    total_costs = {"total_heating_cost": 0, "total_dhw_cost": 0, "cases": []}

    if project.params["loan_check"]:
        loan = min(project.params["loan_amount_%"]/100, 1)
    else:
        loan = 0
    if project.params["incentives_check"] and int(project.params["incentives_refund_years"]) == 0:
        bonus = min(project.params["incentives_amount_%"] / 100, 1)
    else:
        bonus = 0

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

        costifissi_values[case.id] = {}
        cos_val = costifissi_values[case.id]

        cos_val["current_fuel_energy"] = calc_dispersed_eff["current_params"]["selq_f"] + \
            calc_dispersed_eff["current_params"]["selqDHW_f"]
        cos_val["planned_fuel_energy"] = calc_dispersed_eff["planned_params"]["selq_f"] + \
            calc_dispersed_eff["planned_params"]["selqDHW_f"]
        cos_val["saved_fuel_energy"] = cos_val["current_fuel_energy"] - cos_val["planned_fuel_energy"]

        cos_val["current_fuel_bill"] = npv_values["vc_values"]["current_params"]["selVC_f"] + \
            npv_values["vc_values"]["current_params"]["selVCDHW_f"]
        cos_val["planned_fuel_bill"] = npv_values["vc_values"]["planned_params"]["selVC_f"] + \
            npv_values["vc_values"]["planned_params"]["selVCDHW_f"]
        cos_val["saved_fuel_bill"] = cos_val["current_fuel_bill"] - cos_val["planned_fuel_bill"]

        cos_val["current_electric_energy"] = calc_dispersed_eff["current_params"]["selq_e"] + \
            calc_dispersed_eff["current_params"]["selqDHW_e"]
        cos_val["planned_electric_energy"] = calc_dispersed_eff["planned_params"]["selq_e"] + \
            calc_dispersed_eff["planned_params"]["selqDHW_e"]
        cos_val["saved_electric_energy"] = cos_val["current_electric_energy"] - cos_val["planned_electric_energy"]

        cos_val["current_electric_bill"] = npv_values["vc_values"]["current_params"]["selVC_e"] + \
            npv_values["vc_values"]["current_params"]["selVCDHW_e"]
        cos_val["planned_electric_bill"] = npv_values["vc_values"]["planned_params"]["selVC_e"] + \
            npv_values["vc_values"]["planned_params"]["selVCDHW_e"]
        cos_val["saved_electric_bill"] = cos_val["current_electric_bill"] - cos_val["planned_electric_bill"]

        cos_val["current_heating_energy_loss"] = calc_dispersed_eff["current_params"]["selq_d"]
        cos_val["planned_heating_energy_loss"] = calc_dispersed_eff["planned_params"]["selq_d"]
        cos_val["saved_heating_energy_loss"] = cos_val["current_heating_energy_loss"] - \
            cos_val["planned_heating_energy_loss"]

        cos_val["current_dhw_energy_loss"] = calc_dispersed_eff["current_params"]["selqDHW_d"]
        cos_val["planned_dhw_energy_loss"] = calc_dispersed_eff["planned_params"]["selqDHW_d"]
        cos_val["saved_dhw_energy_loss"] = cos_val["current_dhw_energy_loss"] - cos_val["planned_dhw_energy_loss"]

        cos_val["cost_loan_bonus"] = total_costs["cases"][case.id - 1]["total_case_cost"] * \
            (1 - loan - bonus)

        cos_val["qvan_m2"] = npv_values["qvan"] / calc_dispersed_eff["current_params"]["s_floor_area"]
        if cos_val["cost_loan_bonus"] != 0:
            cos_val["quick_PI"] = 1 + npv_values["qvan"] / cos_val["cost_loan_bonus"]
        else:
            cos_val["quick_PI"] = "+oo"

        # esaved is here normally

        proj_target[case.id] = {}
        p_t = proj_target[case.id]

        p_t["total_case_cost"] = total_costs["cases"][case.id - 1]["total_case_cost"]
        p_t["cost_loan_bonus"] = cos_val["cost_loan_bonus"]
        p_t["qvan"] = round(npv_values["qvan"], 1)
        p_t["qvan_m2"] = round(cos_val["qvan_m2"], 3)
        p_t["qirr"] = round(npv_values["qirr"], 3) * 100
        p_t["qirr_discount"] = round((npv_values["qirr"] - case.common_params["discount_rate"]), 3) * 100
        p_t["discount_rate"] = round(case.common_params["discount_rate"], 3) * 100
        if cos_val["quick_PI"] != "+oo":
            p_t["quick_pi"] = round(cos_val["quick_PI"], 3)
        else:
            p_t["quick_pi"] = cos_val["quick_PI"]
        p_t["qpb"] = round(npv_values["qpb"], 1)

    total_project_cost = total_costs["total_heating_cost"] + total_costs["total_dhw_cost"]
    total_project_cost_loan = total_project_cost * (1 - loan)
    x = 1

