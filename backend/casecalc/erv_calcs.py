import numpy


def erv_first_case(cases, cashflow, investment, erv_output):
    interest_period = 12
    avg_monthly_cashflow = 0
    for case in cases:
        for i in range(1, case.common_params["first_case_cashflow_years"] + 1):
            avg_monthly_cashflow += cashflow[i] / 12
        erv_output["avg_monthly_cashflow"] = avg_monthly_cashflow / case.common_params["first_case_cashflow_years"]
        erv_output["on_bill_amount"] = numpy.pmt(case.common_params["first_case_utility_wacc"] / interest_period,
                                                 case.common_params["first_case_tenure"] / interest_period, investment)
