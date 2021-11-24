import numpy
import math


def erv_first_case(cases, cashflow, investment, erv_output):
    interest_period = 12
    for case in cases:
        avg_monthly_cashflow = 0
        for i in range(1, case.common_params["first_case_cashflow_years"] + 1):
            avg_monthly_cashflow += cashflow[i] / 12

        erv_output["bill_savings"] = \
            avg_monthly_cashflow / case.common_params["first_case_cashflow_years"]

        erv_output["on_bill_amount"] = \
            numpy.pmt(case.common_params["first_case_utility_wacc"] / interest_period,
                      case.common_params["first_case_tenure"] * interest_period, investment)


def erv_second_case(cases, cashflow, investment, erv_output):
    interest_period = 12
    for case in cases:
        avg_monthly_cashflow = 0
        for i in range(1, case.common_params["first_case_cashflow_years"] + 1):
            avg_monthly_cashflow += cashflow[i] / (12 * case.common_params["dwelling_count"])

        erv_output["bill_savings"] = \
            avg_monthly_cashflow / case.common_params["second_case_cashflow_years"]

        erv_output["max_on_bill"] = \
            erv_output["second_case"]["bill_savings"] * (1 - case.common_params["second_case_golden_rule"])
        
        erv_output["tenure"] = calculate_tenure(
            case.common_params["second_case_on_bill_amount"] * case.common_params["dwelling_count"],
            case.common_params["second_case_utility_wacc"] / interest_period, investment) / interest_period


def calculate_tenure(payment, interest_rate, investment):
    exp = 1 - (investment * interest_rate / payment)
    base = 1 / (1 + interest_rate)
    return math.log(exp, base)


def erv_third_case(cases, cashflow, investment, erv_output):
    interest_period = 12
    for case in cases:
        avg_monthly_cashflow = 0
        for i in range(1, case.common_params["third_case_cashflow_years"] + 1):
            avg_monthly_cashflow += cashflow[i] / 12

        erv_output["bill_savings"] = \
            avg_monthly_cashflow / case.common_params["third_case_cashflow_years"]
        erv_output["investment_repayment"] = investment / (interest_period * case.common_params["third_case_tenure"])

        erv_output["ob_amount_util"] = \
            numpy.pmt(case.common_params["third_case_utility_margin"] / interest_period,
                      case.common_params["third_case_tenure"] * interest_period, investment) - \
            erv_output["investment_repayment"]

        erv_output["ob_amount_bank"] = \
            numpy.pmt(case.common_params["third_case_bank_rate"] / interest_period,
                      case.common_params["third_case_tenure"] * interest_period, investment) - \
            erv_output["investment_repayment"]
