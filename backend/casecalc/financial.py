def quick_npv(vita, year, vc_f, vc_e, fixc, pp_params):
    p = {"van_mc": {}, "van_MCPB": {}, "cashflow": {}}
    # added by us, todo: check
    return_time = 0
    rata0 = 0
    loanyrs = 0
    rataloan0 = 0
    if year == 0:
        fixc0 = fixc
        if bool(pp_params["incentives_check"]):
            bonus = min(pp_params["incentives_amount_%"] / 100, 1)
            return_time = pp_params["incentives_refund_years"]
            if return_time != 0:
                rata0 = bonus * fixc0 / return_time
        else:
            bonus = 0
            rata0 = 0

        if bool(pp_params["loan_check"]):
            loanyrs = pp_params["loan_refund_years"]
            loan = min(pp_params["loan_amount_%"] / 100, 1) * fixc0
            loan_rate = max(min(pp_params["loan_rate"] / 100, 1), 0.0000000001)
            rataloan0 = loan * loan_rate / (1 - 1 / (1 + loan_rate) ** loanyrs)
        else:
            loan = 0
            rataloan0 = 0

        tasso_integrale = 1
        if return_time == 0:
            p["van_mc"][0] = -(fixc0 * (1 - bonus) - loan)
            p["van_MCPB"][0] = -(fixc0 * (1 - bonus) - loan)
            p["cashflow"][0] = -(fixc0 * (1 - bonus) - loan)
        else:
            p["van_mc"][0] = -(fixc0 - loan)
            p["van_MCPB"][0] = -(fixc0 - loan)
            p["cashflow"][0] = -(fixc0 - loan)

    if year > 0:
        if year > return_time:
            rata = 0
        else:
            rata = rata0
        if year > loanyrs:
            rata_loan = 0
        else:
            rata_loan = rataloan0

        p["cashflow"][year] = \
            vc_f["current_params"] - vc_f["planned_params"] + vc_e["current_params"] \
            - vc_e["planned_params"] + rata - rata_loan
        tasso_integrale = tasso_integrale * (1 + TassoSconto_MC(0))
        if tasso_integrale != 0:
            p["cashflowAtt"][year] = p["cashflow"][year] / tasso_integrale
            p["van_mc"][year] = p["van_mc"][year - 1] + p["cashflowAtt"][year] + rata / tasso_integrale
        p["van_MCPB"][year] = p["van_MCPB"][year - 1] + p["cashflow"][year] + rata

    if year == vita:
        x = 1

    return []


def total_investment_costs(case, fixed_costs, total_costs):
    case_total_costs = {"case_id": case.id, "heating_cost": fixed_costs["heating_cost"],
                        "dhw_cost": fixed_costs["dhw_cost"],
                        "total_case_cost": fixed_costs["heating_cost"] + fixed_costs["dhw_cost"]}
    total_costs["cases"].append(case_total_costs)
    total_costs["total_heating_cost"] = total_costs["total_heating_cost"] + fixed_costs["heating_cost"]
    total_costs["total_dhw_cost"] = total_costs["total_dhw_cost"] + fixed_costs["dhw_cost"]
