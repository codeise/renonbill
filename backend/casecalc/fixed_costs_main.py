from casecalc.efficiency import heating_efficiency
from casecalc.financial import quick_npv, total_investment_costs
from casecalc.fixed_costs_inner import calculate_costs
from casecalc.parameters import prepare_pp


def fixed_costs_main(user, project, cases, constants):
    costifissi_case_values = {}
    proj_target = {}
    report = {}
    npv_values = {}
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

        costifissi_case_values[case.id] = {}
        cos_val = costifissi_case_values[case.id]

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

    costifissi_total_values = {
        "current_fuel_energy": 0,
        "planned_fuel_energy": 0,
        "saved_fuel_energy": 0,
        "current_fuel_bill": 0,
        "planned_fuel_bill": 0,
        "saved_fuel_bill": 0,
        "current_electric_energy": 0,
        "planned_electric_energy": 0,
        "saved_electric_energy": 0,
        "current_electric_bill": 0,
        "planned_electric_bill": 0,
        "saved_electric_bill": 0,
        "current_heating_energy_loss": 0,
        "planned_heating_energy_loss": 0,
        "saved_heating_energy_loss": 0,
        "current_dhw_energy_loss": 0,
        "planned_dhw_energy_loss": 0,
        "saved_dhw_energy_loss": 0
    }
    for i in range(1, len(cases) + 1):
        costifissi_total_values["current_fuel_energy"] = costifissi_total_values["current_fuel_energy"] + \
            costifissi_case_values[i]["current_fuel_energy"]
        costifissi_total_values["planned_fuel_energy"] = costifissi_total_values["planned_fuel_energy"] + \
            costifissi_case_values[i]["planned_fuel_energy"]
        costifissi_total_values["saved_fuel_energy"] = costifissi_total_values["saved_fuel_energy"] + \
            costifissi_case_values[i]["saved_fuel_energy"]

        costifissi_total_values["current_fuel_bill"] = costifissi_total_values["current_fuel_bill"] + \
            costifissi_case_values[i]["current_fuel_bill"]
        costifissi_total_values["planned_fuel_bill"] = costifissi_total_values["planned_fuel_bill"] + \
            costifissi_case_values[i]["planned_fuel_bill"]
        costifissi_total_values["saved_fuel_bill"] = costifissi_total_values["saved_fuel_bill"] + \
            costifissi_case_values[i]["saved_fuel_bill"]

        costifissi_total_values["current_electric_energy"] = costifissi_total_values["current_electric_energy"] + \
            costifissi_case_values[i]["current_electric_energy"]
        costifissi_total_values["planned_electric_energy"] = costifissi_total_values["planned_electric_energy"] + \
            costifissi_case_values[i]["planned_electric_energy"]
        costifissi_total_values["saved_electric_energy"] = costifissi_total_values["saved_electric_energy"] + \
            costifissi_case_values[i]["saved_electric_energy"]

        costifissi_total_values["current_electric_bill"] = costifissi_total_values["current_electric_bill"] + \
            costifissi_case_values[i]["current_electric_bill"]
        costifissi_total_values["planned_electric_bill"] = costifissi_total_values["planned_electric_bill"] + \
            costifissi_case_values[i]["planned_electric_bill"]
        costifissi_total_values["saved_electric_bill"] = costifissi_total_values["saved_electric_bill"] + \
            costifissi_case_values[i]["saved_electric_bill"]

        costifissi_total_values["current_heating_energy_loss"] = costifissi_total_values["current_heating_energy_loss"]\
            + costifissi_case_values[i]["current_heating_energy_loss"]
        costifissi_total_values["planned_heating_energy_loss"] = costifissi_total_values["planned_heating_energy_loss"]\
            + costifissi_case_values[i]["planned_heating_energy_loss"]
        costifissi_total_values["saved_heating_energy_loss"] = costifissi_total_values["saved_heating_energy_loss"]\
            + costifissi_case_values[i]["saved_heating_energy_loss"]

        costifissi_total_values["current_dhw_energy_loss"] = costifissi_total_values["current_dhw_energy_loss"] + \
            costifissi_case_values[i]["current_dhw_energy_loss"]
        costifissi_total_values["planned_dhw_energy_loss"] = costifissi_total_values["planned_dhw_energy_loss"] + \
            costifissi_case_values[i]["planned_dhw_energy_loss"]
        costifissi_total_values["saved_dhw_energy_loss"] = costifissi_total_values["saved_dhw_energy_loss"] + \
            costifissi_case_values[i]["saved_dhw_energy_loss"]

        report[i] = {}
        tmp_report = report[i]

        tmp_report["current_fuel_energy"] = costifissi_case_values[i]["current_fuel_energy"] / 3.6
        tmp_report["planned_fuel_energy"] = costifissi_case_values[i]["planned_fuel_energy"] / 3.6
        tmp_report["saved_fuel_energy"] = costifissi_case_values[i]["saved_fuel_energy"] / 3.6

        tmp_report["current_fuel_bill"] = costifissi_case_values[i]["current_fuel_bill"]
        tmp_report["planned_fuel_bill"] = costifissi_case_values[i]["planned_fuel_bill"]
        tmp_report["saved_fuel_bill"] = costifissi_case_values[i]["saved_fuel_bill"]

        tmp_report["current_electric_energy"] = costifissi_case_values[i]["current_electric_energy"] / 3.6
        tmp_report["planned_electric_energy"] = costifissi_case_values[i]["planned_electric_energy"] / 3.6
        tmp_report["saved_electric_energy"] = costifissi_case_values[i]["saved_electric_energy"] / 3.6

        tmp_report["current_electric_bill"] = costifissi_case_values[i]["current_electric_bill"]
        tmp_report["planned_electric_bill"] = costifissi_case_values[i]["planned_electric_bill"]
        tmp_report["saved_electric_bill"] = costifissi_case_values[i]["saved_electric_bill"]

        tmp_report["current_heating_energy_loss"] = costifissi_case_values[i]["current_heating_energy_loss"] / 3.6
        tmp_report["planned_heating_energy_loss"] = costifissi_case_values[i]["planned_heating_energy_loss"] / 3.6
        tmp_report["saved_heating_energy_loss"] = costifissi_case_values[i]["saved_heating_energy_loss"] / 3.6

        tmp_report["current_dhw_energy_loss"] = costifissi_case_values[i]["current_dhw_energy_loss"] / 3.6
        tmp_report["planned_dhw_energy_loss"] = costifissi_case_values[i]["planned_dhw_energy_loss"] / 3.6
        tmp_report["saved_dhw_energy_loss"] = costifissi_case_values[i]["saved_dhw_energy_loss"] / 3.6

    report["total_current_fuel_energy"] = costifissi_total_values["current_fuel_energy"] / 3.6
    report["total_planned_fuel_energy"] = costifissi_total_values["planned_fuel_energy"] / 3.6
    report["total_saved_fuel_energy"] = costifissi_total_values["saved_fuel_energy"] / 3.6

    report["total_current_fuel_bill"] = costifissi_total_values["current_fuel_bill"]
    report["total_planned_fuel_bill"] = costifissi_total_values["planned_fuel_bill"]
    report["total_saved_fuel_bill"] = costifissi_total_values["saved_fuel_bill"]

    report["total_current_electric_energy"] = costifissi_total_values["current_electric_energy"] / 3.6
    report["total_planned_electric_energy"] = costifissi_total_values["planned_electric_energy"] / 3.6
    report["total_saved_electric_energy"] = costifissi_total_values["saved_electric_energy"] / 3.6

    report["total_current_electric_bill"] = costifissi_total_values["current_electric_bill"]
    report["total_planned_electric_bill"] = costifissi_total_values["planned_electric_bill"]
    report["total_saved_electric_bill"] = costifissi_total_values["saved_electric_bill"]

    report["total_current_heating_energy_loss"] = costifissi_total_values["current_heating_energy_loss"] / 3.6
    report["total_planned_heating_energy_loss"] = costifissi_total_values["planned_heating_energy_loss"] / 3.6
    report["total_saved_heating_energy_loss"] = costifissi_total_values["saved_heating_energy_loss"] / 3.6

    report["total_current_dhw_energy_loss"] = costifissi_total_values["current_dhw_energy_loss"] / 3.6
    report["total_planned_dhw_energy_loss"] = costifissi_total_values["planned_dhw_energy_loss"] / 3.6
    report["total_saved_dhw_energy_loss"] = costifissi_total_values["saved_dhw_energy_loss"] / 3.6

    report["vita"] = npv_values["vita"]
    report["investment"] = total_project_cost
    report["investment_loan"] = total_project_cost_loan
    report["loan"] = loan
    report["loan_refund_time"] = project.params["loan_refund_years"]
    report["loan_rate"] = project.params["loan_rate"]
    report["tax_refund_time"] = project.params["incentives_refund_years"]
    x = 1
