import math

from casecalc.variable_costs import selected_variable_costs, get_vita


def new_van(vc_f, vc_e, constants, fixed_costs, case, cases, project_params, year):
    vcs = constants.variable_costs
    # Because of the bug in VB project_params["time_horizon_years"] is replaced with 20
    # todo: replace with project_params["time_horizon_years"] when done with testing
    vita = min(20, get_vita(vcs))
    tasso_integrale, return_time, rata0, loanyrs, rataloan0, qpb, qvan, flagdpb, flagpb = 0, 0, 0, 0, 0, 0, 0, 0, 0
    total_cost = fixed_costs["heating_cost"] + fixed_costs["dhw_cost"]
    if year == 0:
        loanyrs, rata0, rataloan0, return_time, tasso_integrale = \
            npv_year_eq_zero(loanyrs, p, project_params, rata0, rataloan0, return_time, tasso_integrale, total_cost)

    if year > 0:
        qpb, tasso_integrale = npv_year_gt_zero(case, flagdpb, flagpb, loanyrs, p, qpb, rata0, rataloan0,
                                                return_time, tasso_integrale, vc_e, vc_f, vita, year)
    return []


def quick_npv(case, calc_dispersed_eff, constants, fixed_costs, project_params):
    vcs = constants.variable_costs
    # Because of the bug in VB project_params["time_horizon_years"] is replaced with 20
    # todo: replace with project_params["time_horizon_years"] when done with testing
    vita = min(20, get_vita(vcs))
    tasso_integrale, return_time, rata0, loanyrs, rataloan0, qpb, qvan, flagdpb, flagpb = 0, 0, 0, 0, 0, 0, 0, 0, 0
    p = {"van_mc": {}, "van_MCPB": {}, "cashflow": {}, "cashflowAtt": {}}
    npv = {}
    qirr = {}
    vc_separated = {}
    for year in range(0, vita + 1):
        vc_e, vc_f, vc_separated = selected_variable_costs(calc_dispersed_eff, case, vcs, year)
        total_cost = fixed_costs["heating_cost"] + fixed_costs["dhw_cost"]
        if year == 0:
            loanyrs, rata0, rataloan0, return_time, tasso_integrale = \
                npv_year_eq_zero(loanyrs, p, project_params, rata0, rataloan0, return_time, tasso_integrale, total_cost)

        if year > 0:
            qpb, tasso_integrale = npv_year_gt_zero(case, flagdpb, flagpb, loanyrs, p, qpb, rata0, rataloan0,
                                                    return_time, tasso_integrale, vc_e, vc_f, vita, year)

        if year == vita:
            qvan = p["van_mc"][year]
            qirr = irr(case, p["cashflow"], year)
            for i in range(0, vita + 1):
                npv[i] = p["van_mc"][i]

    return {"qpb": qpb, "qvan": qvan, "npv": npv, "qirr": qirr, "vcs": vcs, "vc_values": vc_separated, "vita": vita}


def npv_year_gt_zero(case, flagdpb, flagpb, loanyrs, p, qpb, rata0, rataloan0, return_time, tasso_integrale, vc_e, vc_f,
                     vita, year):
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
    tasso_integrale = tasso_integrale * (1 + case.common_params["discount_rate"])
    if tasso_integrale != 0:
        p["cashflowAtt"][year] = p["cashflow"][year] / tasso_integrale
        p["van_mc"][year] = p["van_mc"][year - 1] + p["cashflowAtt"][year] + rata / tasso_integrale
    p["van_MCPB"][year] = p["van_MCPB"][year - 1] + p["cashflow"][year] + rata
    if p["van_mc"][year] > 0 >= p["van_mc"][year - 1]:
        qpb = ((year - 1) * p["van_mc"][year] - year * p["van_mc"][year - 1]) / \
              (p["van_mc"][year] - p["van_mc"][year - 1])
        flagdpb = 1
    if p["van_MCPB"][year] > 0 >= p["van_MCPB"][year - 1]:
        flagpb = 1
    if year == vita:
        if flagdpb == 0 and p["van_mc"][year] != p["van_mc"][year - 1]:
            qpb = ((year - 1) * p["van_mc"][year] - year * p["van_mc"][year - 1]) / \
                  (p["van_mc"][year] - p["van_mc"][year - 1])
        if flagpb == 0:
            pass  # 'PB = ((year - 1) * van_MCPB(year) - year * van_MCPB(year - 1)) / (van_MCPB(year) - van_MCPB(year - 1))
    return qpb, tasso_integrale


def npv_year_eq_zero(loanyrs, p, project_params, rata0, rataloan0, return_time, tasso_integrale, total_cost):
    fixc0 = total_cost
    if bool(project_params["incentives_check"]):
        bonus = min(project_params["incentives_amount_%"] / 100, 1)
        return_time = project_params["incentives_refund_years"]
        if return_time != 0:
            rata0 = bonus * fixc0 / return_time
    else:
        bonus = 0
        rata0 = 0
    if bool(project_params["loan_check"]):
        loanyrs = project_params["loan_refund_years"]
        loan = min(project_params["loan_amount_%"] / 100, 1) * fixc0
        loan_rate = max(min(project_params["loan_rate"] / 100, 1), 0.0000000001)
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
    return loanyrs, rata0, rataloan0, return_time, tasso_integrale


def irr(case, cashflow, year):
    # if year > project_params["time_horizon_years"]: return
    index, xv, fx0, dfdx0 = 0, 0, 0, 0
    irrflag = True
    x0 = case.common_params["discount_rate"]
    x = x0
    while True:
        index += 1
        xv = x
        fx0 = irr_f(xv, cashflow, year)
        if fx0 == 0:
            break
        dfdx0 = irr_fdx(xv, cashflow, year)
        if dfdx0 == 0:
            break
        x = xv - fx0 / dfdx0
        if abs(x - xv) < 0.000001 or index > 50:
            break
    if index > 50:
        irrflag = False
        x = 0

    return x


def irr_f(x, c, n):
    xx = math.copysign(1, x) * min(abs(x), 1000000000)
    irr_sum = 0
    for i in range(1, n + 1):
        irr_sum += irr_sum + c[i] / (1 + xx) ** i
    return irr_sum + c[0]


def irr_fdx(x, c, n):
    xx = math.copysign(1, x) * min(abs(x), 1000000000)
    irr_sum = 0
    for i in range(1, n + 1):
        irr_sum = irr_sum - i * c[i] / (1 + xx) ** (i + 1)
    return irr_sum + c[0]


def total_investment_costs(case, fixed_costs, total_costs):
    case_total_costs = {
        "case_id": case.id,
        "heating_cost": fixed_costs["heating_cost"],
        "dhw_cost": fixed_costs["dhw_cost"],
        "total_case_cost": fixed_costs["heating_cost"] + fixed_costs["dhw_cost"]
    }
    total_costs["cases"].append(case_total_costs)
    total_costs["total_heating_cost"] = total_costs["total_heating_cost"] + fixed_costs["heating_cost"]
    total_costs["total_dhw_cost"] = total_costs["total_dhw_cost"] + fixed_costs["dhw_cost"]


def get_total_case_cost(total_costs, case):
    for case_total in total_costs["cases"]:
        if case_total["case_id"] == case.id:
            return case_total
    return None
