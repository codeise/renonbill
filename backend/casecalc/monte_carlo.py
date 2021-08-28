from casecalc.dispersed_heat import get_hdd_rad


def execute_mc(cases, constants, year):
    index = 0
    mc_output = {}
    noisematrix = {}
    noisematrix_result = {"current": {}, "planned": {}}
    for case in cases:
        index += 1
        hdd_rad = get_hdd_rad(case.common_params, constants)
        if year == 0:
            noise(noisematrix)
        else:
            for i in range(1, 51):
                noisematrix_result["current"][i] = noisematrix[case.id, i, case.current_params]
                noisematrix_result["planned"][i] = noisematrix[case.id, i, case.planned_params]
    # somme(VetS(sqDHW_d, sq_d), VetS(sqDHW_p, sq_p), VetS(sqDHW_f, sq_f), VetS(sqDHW_e, sq_e), VetS(sqDHW_s, sq_s), VetS(sVCDHW_f, sVC_f), VetS(sVCDHW_e, sVC_e), sFixCDHW + sFixC)


def noise(output):
    return output

