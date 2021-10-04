from casecalc.consumi import consumi

# Not called anymore
def full_consumi(project, cases, constants, vitamax, statics, case_statics, vita, report, pub_rating, ui_output,
                 outflag, matrices_van):
    for year in range(0, vitamax + 1):
        # 0: irun
        consumi(project, cases, constants, year, 0, statics, case_statics, vita, report, pub_rating,
                ui_output, outflag, matrices_van)
