from casecalc.consumi import consumi


def full_consumi(project, cases, constants, call_time, statics, case_statics, vita, report, pub_rating, ui_output, outflag):
    for year in range(0, call_time + 1):
        # 0: monte_carlo, 0: irun
        consumi(project, cases, constants, 0, year, 0, statics, case_statics, vita,
                report, pub_rating, ui_output, outflag)
