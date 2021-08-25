from casecalc.dispersed_heat import calculate
from casecalc.efficiency import heating_efficiency
from casecalc.financial import total_investment_costs, new_van, get_npv_params
from casecalc.fixed_costs_inner import calculate_costs
from casecalc.parameters import validate_case_parameters
from casecalc.variable_costs import selected_variable_costs


def consumi(project, cases, constants, monte_carlo, year, irun, statics, statics_per_case, vita,
            report, pub_rating, ui_output, outflag):
    dispersed_heat_values = {}
    dispersed_heat_keys = [
        "q_win", "qsg", "q_floor", "q_roof", "q_v", "q_w", "q_is", "q_dhw", "s_floor_area", "selq_d", "selq_p",
        "selq_f", "selq_e", "selq_s", "selqDHW_d", "selqDHW_p", "selqDHW_f", "selqDHW_e", "selqDHW_s"
    ]
    total_sel_variables = {
        "current_params": dict.fromkeys(dispersed_heat_keys, 0),
        "planned_params": dict.fromkeys(dispersed_heat_keys, 0)
    }
    vc_variables = {}
    vc_keys = ["selVC_f", "selVC_e", "selVCDHW_f", "selVCDHW_e"]
    total_vc_variables = {
        "current_params": dict.fromkeys(vc_keys, 0),
        "planned_params": dict.fromkeys(vc_keys, 0)
    }
    total_costs = {"total_heating_cost": 0, "total_dhw_cost": 0, "cases": []}
    billnew, schurn, sdefau, schurn95, sdefau95 = 0, 0, 0, 0, 0
    # todo: confirm this is correct, put on this scope as it seems this is global in consumi
    fixed_costs = {"heating_cost": 0, "dhw_cost": 0}

    index = 0
    for case in cases:
        index += 1
        validate_case_parameters(case.current_params)
        validate_case_parameters(case.planned_params)

        # todo: According to monte_carlo value. mc_noise and other functions will be implemented here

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
        last_case = index == (len(cases))
        new_van(statics, statics_per_case, vc_f, vc_e, vita, fixed_costs, case, cases, project.params,
                year, last_case, total_sel_variables["current_params"]["s_floor_area"], irun, monte_carlo,
                ui_output, report, pub_rating, outflag)
    if year == 0 and monte_carlo == 0:
        billnew = total_vc_variables["planned_params"]["selVC_f"] + \
                   total_vc_variables["planned_params"]["selVC_e"] + \
                   total_vc_variables["planned_params"]["selVCDHW_f"] + \
                   total_vc_variables["planned_params"]["selVCDHW_e"]
        if billnew != 0:
            pub_rating["schrun_billnew"] = schurn / billnew
            pub_rating["sdeafu_billnew"] = sdefau / billnew
            pub_rating["schrun95_billnew"] = schurn95 / billnew
            pub_rating["sdeafu95_billnew"] = sdefau95 / billnew

    if (year == 0 or year == 1) and monte_carlo == 0:
        esaved = - (total_sel_variables["planned_params"]["selq_f"] -
                    total_sel_variables["current_params"]["selq_f"] +
                    total_sel_variables["planned_params"]["selqDHW_f"] -
                    total_sel_variables["current_params"]["selqDHW_f"] +
                    total_sel_variables["planned_params"]["selq_e"] -
                    total_sel_variables["current_params"]["selq_e"] +
                    total_sel_variables["planned_params"]["selqDHW_e"] -
                    total_sel_variables["current_params"]["selqDHW_e"])
        pub_rating["esaved"] = esaved / (total_sel_variables["current_params"]["selq_f"] +
                                         total_sel_variables["current_params"]["selqDHW_f"] +
                                         total_sel_variables["current_params"]["selq_e"] +
                                         total_sel_variables["current_params"]["selqDHW_e"])

    # todo: global variables FlagChanges and FlagchangesDHW are changed here
    # todo: carry some of the values from pubrating to report here.
    # In VB code, they do it with integer indexes. I will find a way to implement that

    total_floor_area = total_sel_variables["current_params"]["s_floor_area"]

    if year == 0:
        for params_type in ["current_params", "planned_params"]:
            if params_type == "current_params":
                type = "current"
            else:
                type = "planned"
            # heating values for current and planned
            formato(project.params["unit_option"], ui_output, total_floor_area, type, "heating_en_losses",
                    total_sel_variables[params_type]["selq_d"])
            formato(project.params["unit_option"], ui_output, total_floor_area, type, "heating_fuel_en_consumption",
                    total_sel_variables[params_type]["selq_f"])
            formato(project.params["unit_option"], ui_output, total_floor_area, type, "heating_electric_en_consumption",
                    total_sel_variables[params_type]["selq_e"])
            formato(project.params["unit_option"], ui_output, total_floor_area, type, "heating_solar_en_exploitation",
                    total_sel_variables[params_type]["selq_s"])
            formato(project.params["unit_option"], ui_output, total_floor_area, type, "heating_primary_en_consumption",
                    total_sel_variables[params_type]["selq_p"])
            formatob(project.params["unit_option"], ui_output, total_floor_area, type, "heating_fuel_en_bill",
                     total_vc_variables[params_type]["selVC_f"])
            formatob(project.params["unit_option"], ui_output, total_floor_area, type, "heating_electric_en_bill",
                     total_vc_variables[params_type]["selVC_e"])
            formatob(project.params["unit_option"], ui_output, total_floor_area, type, "heating_en_bill",
                     total_vc_variables[params_type]["selVC_f"] + total_vc_variables[params_type]["selVC_e"])

            # dhw values for current and planned
            formato(project.params["unit_option"], ui_output, total_floor_area, type, "dhw_en_losses",
                    total_sel_variables[params_type]["selqDHW_d"])
            formato(project.params["unit_option"], ui_output, total_floor_area, type, "dhw_fuel_en_consumption",
                    total_sel_variables[params_type]["selqDHW_f"])
            formato(project.params["unit_option"], ui_output, total_floor_area, type, "dhw_electric_en_consumption",
                    total_sel_variables[params_type]["selqDHW_e"])
            formato(project.params["unit_option"], ui_output, total_floor_area, type, "dhw_solar_en_exploitation",
                    total_sel_variables[params_type]["selqDHW_s"])
            formato(project.params["unit_option"], ui_output, total_floor_area, type, "dhw_primary_en_consumption",
                    total_sel_variables[params_type]["selqDHW_p"])
            formatob(project.params["unit_option"], ui_output, total_floor_area, type, "dhw_fuel_en_bill",
                     total_vc_variables[params_type]["selVCDHW_f"])
            formatob(project.params["unit_option"], ui_output, total_floor_area, type, "dhw_electric_en_bill",
                     total_vc_variables[params_type]["selVCDHW_e"])
            formatob(project.params["unit_option"], ui_output, total_floor_area, type, "dhw_en_bill",
                     total_vc_variables[params_type]["selVCDHW_f"] + total_vc_variables[params_type]["selVCDHW_e"])

            # current and planned heating details values
            formato(project.params["unit_option"], ui_output, total_floor_area, "details_heating_" + type, "ewall",
                    total_sel_variables[params_type]["q_w"])
            formato(project.params["unit_option"], ui_output, total_floor_area, "details_heating_" + type, "ewin",
                    total_sel_variables[params_type]["q_win"])
            formato(project.params["unit_option"], ui_output, total_floor_area, "details_heating_" + type, "efloor",
                    total_sel_variables[params_type]["q_floor"])
            formato(project.params["unit_option"], ui_output, total_floor_area, "details_heating_" + type, "eroof",
                    total_sel_variables[params_type]["q_roof"])
            formato(project.params["unit_option"], ui_output, total_floor_area, "details_heating_" + type, "ev",
                    total_sel_variables[params_type]["q_v"])
            formato(project.params["unit_option"], ui_output, total_floor_area, "details_heating_" + type, "eis",
                    - total_sel_variables[params_type]["q_is"])
            formato(project.params["unit_option"], ui_output, total_floor_area, "details_heating_" + type, "eswin",
                    - total_sel_variables[params_type]["qsg"])

            # current and planned dhw details values
            formato(project.params["unit_option"], ui_output, total_floor_area, "details_dhw_" + type, "ed",
                    total_sel_variables[params_type]["selqDHW_d"])
            formato(project.params["unit_option"], ui_output, total_floor_area, "details_dhw_" + type, "ef",
                    total_sel_variables[params_type]["selqDHW_f"])
            formato(project.params["unit_option"], ui_output, total_floor_area, "details_dhw_" + type, "eel",
                    total_sel_variables[params_type]["selqDHW_e"])
            formato(project.params["unit_option"], ui_output, total_floor_area, "details_dhw_" + type, "ep",
                    total_sel_variables[params_type]["selqDHW_p"])

        # saved heating values
        formato(project.params["unit_option"], ui_output, total_floor_area, "saved", "heating_en_losses",
                total_sel_variables["current_params"]["selq_d"] - total_sel_variables["planned_params"]["selq_d"])
        formato(project.params["unit_option"], ui_output, total_floor_area, "saved", "heating_fuel_en_consumption",
                total_sel_variables["current_params"]["selq_f"] - total_sel_variables["planned_params"]["selq_f"])
        formato(project.params["unit_option"], ui_output, total_floor_area, "saved", "heating_electric_en_consumption",
                total_sel_variables["current_params"]["selq_e"] - total_sel_variables["planned_params"]["selq_e"])
        formato(project.params["unit_option"], ui_output, total_floor_area, "saved", "heating_solar_en_exploitation",
                total_sel_variables["current_params"]["selq_s"] - total_sel_variables["planned_params"]["selq_s"])
        formato(project.params["unit_option"], ui_output, total_floor_area, "saved", "heating_primary_en_consumption",
                total_sel_variables["current_params"]["selq_p"] - total_sel_variables["planned_params"]["selq_p"])
        formatob(project.params["unit_option"], ui_output, total_floor_area, "saved", "heating_fuel_en_bill",
                 total_vc_variables["current_params"]["selVC_f"] - total_vc_variables["planned_params"]["selVC_f"])
        formatob(project.params["unit_option"], ui_output, total_floor_area, "saved", "heating_electric_en_bill",
                 total_vc_variables["current_params"]["selVC_e"] - total_vc_variables["planned_params"]["selVC_e"])
        formatob(project.params["unit_option"], ui_output, total_floor_area, "saved", "heating_en_bill",
                 total_vc_variables["current_params"]["selVC_f"] +
                 total_vc_variables["current_params"]["selVC_e"] -
                 total_vc_variables["planned_params"]["selVC_f"] -
                 total_vc_variables["planned_params"]["selVC_e"])

        # saved dhw values
        formato(project.params["unit_option"], ui_output, total_floor_area, "saved", "dhw_en_losses",
                total_sel_variables["current_params"]["selqDHW_d"] - total_sel_variables["planned_params"]["selqDHW_d"])
        formato(project.params["unit_option"], ui_output, total_floor_area, "saved", "dhw_fuel_en_consumption",
                total_sel_variables["current_params"]["selqDHW_f"] - total_sel_variables["planned_params"]["selqDHW_f"])
        formato(project.params["unit_option"], ui_output, total_floor_area, "saved", "dhw_electric_en_consumption",
                total_sel_variables["current_params"]["selqDHW_e"] - total_sel_variables["planned_params"]["selqDHW_e"])
        formato(project.params["unit_option"], ui_output, total_floor_area, "saved", "dhw_solar_en_exploitation",
                total_sel_variables["current_params"]["selqDHW_s"] - total_sel_variables["planned_params"]["selqDHW_s"])
        formato(project.params["unit_option"], ui_output, total_floor_area, "saved", "dhw_primary_en_consumption",
                total_sel_variables["current_params"]["selqDHW_p"] - total_sel_variables["planned_params"]["selqDHW_p"])
        formatob(project.params["unit_option"], ui_output, total_floor_area, "saved", "dhw_fuel_en_bill",
                 total_vc_variables["current_params"]["selVCDHW_f"] - total_vc_variables["planned_params"]["selVCDHW_f"])
        formatob(project.params["unit_option"], ui_output, total_floor_area, "saved", "dhw_electric_en_bill",
                 total_vc_variables["current_params"]["selVCDHW_e"] - total_vc_variables["planned_params"]["selVCDHW_e"])
        formatob(project.params["unit_option"], ui_output, total_floor_area, "saved", "dhw_en_bill",
                 total_vc_variables["current_params"]["selVCDHW_f"] +
                 total_vc_variables["current_params"]["selVCDHW_e"] -
                 total_vc_variables["planned_params"]["selVCDHW_f"] -
                 total_vc_variables["planned_params"]["selVCDHW_e"])
        formatob(project.params["unit_option"], ui_output, total_floor_area, "intervention", "cost",
                 total_costs["total_heating_cost"] + total_costs["total_dhw_cost"])

        # difference heating details values
        formato(project.params["unit_option"], ui_output, total_floor_area, "details_heating_difference", "ewall",
                total_sel_variables["current_params"]["q_w"] - total_sel_variables["planned_params"]["q_w"])
        formato(project.params["unit_option"], ui_output, total_floor_area, "details_heating_difference", "ewin",
                total_sel_variables["current_params"]["q_win"] - total_sel_variables["planned_params"]["q_win"])
        formato(project.params["unit_option"], ui_output, total_floor_area, "details_heating_difference", "efloor",
                total_sel_variables["current_params"]["q_floor"] - total_sel_variables["planned_params"]["q_floor"])
        formato(project.params["unit_option"], ui_output, total_floor_area, "details_heating_difference", "eroof",
                total_sel_variables["current_params"]["q_roof"] - total_sel_variables["planned_params"]["q_roof"])
        formato(project.params["unit_option"], ui_output, total_floor_area, "details_heating_difference", "ev",
                total_sel_variables["current_params"]["q_v"] - total_sel_variables["planned_params"]["q_v"])
        formato(project.params["unit_option"], ui_output, total_floor_area, "details_heating_difference", "eis",
                - total_sel_variables["current_params"]["q_is"] + total_sel_variables["planned_params"]["q_is"])
        formato(project.params["unit_option"], ui_output, total_floor_area, "details_heating_difference", "eswin",
                - total_sel_variables["current_params"]["qsg"] + total_sel_variables["planned_params"]["qsg"])

        # difference dhw details values
        formato(project.params["unit_option"], ui_output, total_floor_area, "details_dhw_difference", "ed",
                total_sel_variables["current_params"]["selqDHW_d"] - total_sel_variables["planned_params"]["selqDHW_d"])
        formato(project.params["unit_option"], ui_output, total_floor_area, "details_dhw_difference", "ef",
                total_sel_variables["current_params"]["selqDHW_f"] - total_sel_variables["planned_params"]["selqDHW_f"])
        formato(project.params["unit_option"], ui_output, total_floor_area, "details_dhw_difference", "eel",
                total_sel_variables["current_params"]["selqDHW_e"] - total_sel_variables["planned_params"]["selqDHW_e"])
        formato(project.params["unit_option"], ui_output, total_floor_area, "details_dhw_difference", "ep",
                total_sel_variables["current_params"]["selqDHW_p"] - total_sel_variables["planned_params"]["selqDHW_p"])
    x = 1


def formato(unit_type, ui_output, floor_area, type, name, value):
    name = type + "_" + name
    strformat1, strformat2 = "{:.0f}", "{:.1f}"
    if value > 999999:
        strformat1, strformat2 = "{:.2e}", "{:.2e}"
    if unit_type == "optionmj":
        ui_output[name] = strformat1.format(value)
    elif unit_type == "optionkwh":
        ui_output[name] = strformat1.format(value / 3.6)
    elif unit_type == "optionmjm2":
        ui_output[name] = strformat2.format(value / floor_area)
    elif unit_type == "optionkwhm":
        ui_output[name] = strformat2.format(value / (floor_area * 3.6))


def formatob(unit_type, ui_output, floor_area, type, name, value):
    name = type + "_" + name
    strformat1, strformat2 = "{:.0f}", "{:.1f}"
    if value > 999999:
        strformat1, strformat2 = "{:.2e}", "{:.2e}"
    if unit_type in ["optionmj", "optionkwh"]:
        ui_output[name] = strformat1.format(value)
    else:
        ui_output[name] = strformat2.format(value / floor_area)
