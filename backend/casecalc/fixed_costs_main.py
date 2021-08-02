def fixed_costs_main(user, project, cases):
    report = {}
    pp = project.params
    # this code is to be moved to UI/React, here is only for reference
    if bool(int(pp["loan_check"])):
        loan_amount = min(int(pp["loan_amount_%"]) / 100, 1)
    else:
        loan_amount = 0
    report["loan_check"] = int(pp["loan_check"])
    if bool(int(pp["incentives_check"])):
        report["tax_incentive"] = min(int(pp["incentives_amount_%"]) / 100, 1)
    if bool(int(pp["incentives_check"])) and int(pp["incentives_refund_years"]) == 0:
        bonus = min(int(pp["incentives_amount_%"]) / 100, 1)
    else:
        bonus = 0
    report["incentives_check"] = int(pp["incentives_check"])
    