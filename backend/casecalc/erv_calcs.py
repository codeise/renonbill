import numpy
import math


def erv_first_case(cases, cashflow, investment, erv_output):
    erv_output["first_case"] = {
        "bill_savings": 0,
        "on_bill_amount": 0
    }
    interest_period = 12
    avg_monthly_cashflow = 0
    for case in cases:
        for i in range(1, case.common_params["first_case_cashflow_years"] + 1):
            avg_monthly_cashflow += cashflow[i] / 12

        erv_output["first_case"]["bill_savings"] = \
            avg_monthly_cashflow / case.common_params["first_case_cashflow_years"]
        erv_output["first_case"]["on_bill_amount"] = \
            numpy.pmt(case.common_params["first_case_utility_wacc"] / interest_period,
                      case.common_params["first_case_tenure"] * interest_period, investment)


def erv_second_case(cases, cashflow, investment, erv_output):
    erv_output["second_case"] = {
        "bill_savings": 0,
        "max_on_bill": 0,
        "tenure": 1
    }
    interest_period = 12
    avg_monthly_cashflow = 0
    for case in cases:
        for i in range(1, case.common_params["first_case_cashflow_years"] + 1):
            avg_monthly_cashflow += cashflow[i] / (12 * case.common_params["dwelling_count"])

        erv_output["second_case"]["bill_savings"] = \
            avg_monthly_cashflow / case.common_params["second_case_cashflow_years"]
        erv_output["second_case"]["max_on_bill"] = \
            erv_output["second_case"]["bill_savings"] * (1 - case.common_params["second_case_golden_rule"])
        erv_output["second_case"]["tenure"] = calculate_tenure(
            case.common_params["second_case_on_bill_amount"] * case.common_params["dwelling_count"],
            case.common_params["second_case_utility_wacc"] / interest_period, investment) / interest_period


def calculate_tenure(payment, interest_rate, investment):
    exp = 1 - (investment * interest_rate / payment)
    base = 1 / (1 + interest_rate)
    return math.log(exp, base)
