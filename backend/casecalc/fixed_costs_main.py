from casecalc.constants_helpers import planned_current_fn
from casecalc.dispersed_heat import calculate
from casecalc.efficiency import read_param_eff
from casecalc.financial import quick_npv
from casecalc.fixed_costs_inner import calculate_costs
from casecalc.parameters import validate_case_parameters, prepare_pp
from casecalc.variable_costs import get_fuel_cost, get_electric_cost, get_pellet_cost, get_vita, get_discount_rate


def fixed_costs_main(user, project, cases, constants):
    report = {}
    pp = project.params
    pp_params = prepare_pp(constants, pp, report)
    total_costs = {"total_heating_cost": 0, "total_dhw_cost": 0, "cases": []}
    for case in cases:
        # Call CountryCity(irecord, country_index, city_index), we don't need this as we will pull from db
        # Call writeparam(irecord)
        calc_dispersed_eff = {}
        for params_type in ["current_params", "planned_params"]:
            calc_dispersed_eff[params_type] = {}
            # cdec = calc_dispersed_eff_current
            cdec = calc_dispersed_eff[params_type]
            params = getattr(case, params_type)
            validate_case_parameters(params)  # modifies params
            # dhr = dispersed_heat_result
            dhr = calculate(params, case.common_params, constants)
            # rper = read_param_eff_result
            rper = read_param_eff(params, case.common_params, constants)
            cdec["selq_d"] = \
                dhr["q_v"] + dhr["q_w"] + dhr["q_floor"] + dhr["q_roof"] + dhr["q_win"] - dhr["qsg"] - dhr["q_is"]
            cdec["selq_p"] = cdec["selq_d"] / rper["eta_p"]
            cdec["selq_f"] = cdec["selq_d"] / rper["eta_f"]
            cdec["selq_e"] = cdec["selq_d"] / rper["eta_e"]
            cdec["selq_s"] = cdec["selq_d"] / rper["eta_s"]
            cdec["selqDHW_p"] = dhr["q_dhw"] / rper["eta_dhw_p"]
            cdec["selqDHW_f"] = dhr["q_dhw"] / rper["eta_dhw_f"]
            cdec["selqDHW_e"] = dhr["q_dhw"] / rper["eta_dhw_e"]
            cdec["selqDHW_s"] = dhr["q_dhw"] / rper["eta_dhw_s"]

        fixed_costs = calculate_costs(
            case.current_params,
            case.planned_params,
            case.common_params,
            constants,
            calc_dispersed_eff["planned_params"]["selq_d"],
            report
        )
        case_total_costs = {"case_id": case.id, "heating_cost": fixed_costs["heating_cost"],
                            "dhw_cost": fixed_costs["dhw_cost"],
                            "total_case_cost": fixed_costs["heating_cost"] + fixed_costs["dhw_cost"]}
        total_costs["cases"].append(case_total_costs)
        total_costs["total_heating_cost"] = total_costs["total_heating_cost"] + fixed_costs["heating_cost"]
        total_costs["total_dhw_cost"] = total_costs["total_dhw_cost"] + fixed_costs["dhw_cost"]

        vcs = constants.variable_costs
        vita = min(project.params["time_horizon_years"], get_vita(vcs))
        for year in range(0, vita):
            calc_vc = {}
            for params_type in ["current_params", "planned_params"]:
                params = getattr(case, params_type)
                calc_vc[params_type] = {}
                calc_vc_cur = calc_vc[params_type]
                heating_flag = params["heating_type"]
                heating_dhw_flag = params["DHW_type"]
                pellet = 0
                if heating_flag == 2:
                    pellet = 1
                country = case.common_params["country"]
                c_disp_eff_curr = calc_dispersed_eff[params_type]
                calc_vc_cur["selVC_f"] = c_disp_eff_curr["selq_f"] * get_fuel_cost(vcs, country, year)
                if pellet == 1:
                    calc_vc_cur["selVC_f"] = c_disp_eff_curr["selq_f"] * get_pellet_cost(vcs, country, year)
                calc_vc_cur["selVC_e"] = c_disp_eff_curr["selq_e"] * get_electric_cost(vcs, country, year)
                calc_vc_cur["selVCDHW_f"] = c_disp_eff_curr["selqDHW_f"] * get_fuel_cost(vcs, country, year)
                if pellet == 1 and heating_dhw_flag == 0:
                    calc_vc_cur["selVCDHW_f"] = c_disp_eff_curr["selqDHW_f"] * get_pellet_cost(vcs, country, year)
                calc_vc_cur["selVCDHW_e"] = c_disp_eff_curr["selqDHW_e"] * get_electric_cost(vcs, country, year)
                x = 1
            vc_f = {}
            vc_e = {}
            for params_type in ["current_params", "planned_params"]:
                vc_f[params_type] = calc_vc[params_type]["selVC_f"] + calc_vc[params_type]["selVCDHW_f"]
                vc_e[params_type] = calc_vc[params_type]["selVC_e"] + calc_vc[params_type]["selVCDHW_e"]
            total_cost = fixed_costs["heating_cost"] + fixed_costs["dhw_cost"]
            italy_discount = get_discount_rate(vcs, "Italy")
            quick_npv(vita, year, vc_f, vc_e, total_cost, pp_params)
