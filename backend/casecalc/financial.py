def quick_npv(vita, year, vc_f, vc_e, fixc, pp_params):
    p = {}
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
            p["van_mc"] = -(fixc0 * (1 - bonus) - loan)
            p["van_MCPB"] = -(fixc0 * (1 - bonus) - loan)
            p["cashflow"] = -(fixc0 * (1 - bonus) - loan)
        else:
            p["van_mc"] = -(fixc0 - loan)
            p["van_MCPB"] = -(fixc0 - loan)
            p["cashflow"] = -(fixc0 - loan)

    if year > 0:
        x = 1

    if year == vita:
        x = 1

    return []
