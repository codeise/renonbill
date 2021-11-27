import numpy
import math


def erv_first_case(cases, cashflow, investment, erv_output):
    interest_period = 12
    for case in cases:
        avg_monthly_cashflow = 0
        for i in range(1, case.common_params["obf1_avg_calc_years"] + 1):
            avg_monthly_cashflow += cashflow[i] / 12

        erv_output["obf1_bill_savings"] = \
            avg_monthly_cashflow / case.common_params["obf1_avg_calc_years"]

        erv_output["obf1_onBill_amount"] = \
            numpy.pmt((case.common_params["obf1_utility_WACC"] / 100) / interest_period,
                      case.common_params["obf1_tenure"] * interest_period, investment)


def erv_second_case(cases, cashflow, investment, erv_output):
    interest_period = 12
    for case in cases:
        avg_monthly_cashflow = 0
        for i in range(1, case.common_params["obf2_abg_calc_years"] + 1):
            avg_monthly_cashflow += cashflow[i] / (12 * case.common_params["dwelling_count"])

        erv_output["obf2_bill_savings"] = \
            avg_monthly_cashflow / case.common_params["obf2_abg_calc_years"]

        erv_output["obf2_max_onBill"] = \
            erv_output["obf2_bill_savings"] * (1 - (case.common_params["obf2_golden_rule"] / 100 ))

        erv_output["obf2_tenure"] = calculate_tenure(
            case.common_params["obf2_onBill_amount"] * case.common_params["dwelling_count"],
            (case.common_params["obf2_utility_WACC"] / 100) / interest_period, investment) / interest_period


def calculate_tenure(payment, interest_rate, investment):
    exp = 1 - (investment * interest_rate / payment)
    base = 1 / (1 + interest_rate)
    return math.log(exp, base)


def erv_third_case(cases, cashflow, investment, erv_output):
    interest_period = 12
    for case in cases:
        avg_monthly_cashflow = 0
        for i in range(1, case.common_params["obr1_avg_calc_years"] + 1):
            avg_monthly_cashflow += cashflow[i] / 12

        erv_output["obr1_bill_savings"] = \
            avg_monthly_cashflow / case.common_params["obr1_avg_calc_years"]
        erv_output["obr1_invest_repayment"] = investment / (interest_period * case.common_params["obr1_tenure"])

        erv_output["obr1_amount_util"] = \
            numpy.pmt((case.common_params["obr1_utility_margin"] / 100) / interest_period,
                      case.common_params["obr1_tenure"] * interest_period, investment) - \
            erv_output["obr1_invest_repayment"]

        erv_output["obr1_amount_bank"] = \
            numpy.pmt((case.common_params["obr1_bank_rate"] / 100) / interest_period,
                      case.common_params["obr1_tenure"] * interest_period, investment) - \
            erv_output["obr1_invest_repayment"]

        erv_output["obr1_onBill_amount"] = \
            erv_output["obr1_invest_repayment"] + erv_output["obr1_amount_util"] + erv_output["obr1_amount_bank"]


def erv_fourth_case(cases, cashflow, investment, erv_output):
    interest_period = 12
    for case in cases:
        avg_monthly_cashflow = 0
        for i in range(1, case.common_params["obr2_avg_calc_years"] + 1):
            avg_monthly_cashflow += cashflow[i] / (12 * case.common_params["dwelling_count"])

        erv_output["obr2_bill_savings"] = avg_monthly_cashflow / case.common_params["obr2_avg_calc_years"]
        erv_output["obf2_max_onBill"] = erv_output["obr2_bill_savings"] * (1 - (case.common_params["obr2_golden_rule"] / 100 ))

        erv_output["obr2_tenure"] = investment / (case.common_params["obr2_invest_repayment"] * interest_period)

        erv_output["obr2_amount_util"] = \
            numpy.pmt((case.common_params["obr2_utility_margin"] / 100) / interest_period,
                      erv_output["obr2_tenure"] * interest_period, investment) - \
            case.common_params["obr2_invest_repayment"]

        erv_output["obr2_amount_bank"] = \
            numpy.pmt((case.common_params["obr2_bank_rate"] / 100) / interest_period,
                      erv_output["obr2_tenure"] * interest_period, investment) - \
            case.common_params["obr2_invest_repayment"]

        erv_output["obr2_onBill_amount"] = \
            (case.common_params["obr2_invest_repayment"] + erv_output["obr2_amount_util"] +
             erv_output["obr2_amount_bank"]) / case.common_params["dwelling_count"]
        