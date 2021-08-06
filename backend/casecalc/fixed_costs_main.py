from casecalc.dispersed_heat import calculate
from casecalc.efficiency import read_param_eff
from casecalc.parameters import validate_case_parameters, prepare_pp


def fixed_costs_main(user, project, cases, constants):
    report = {}
    pp = project.params
    # start this code is to be moved to UI/React, here is only for reference (except report assignments)
    pp_params = prepare_pp(constants, pp, report)
    for case in cases:
        # Call CountryCity(irecord, country_index, city_index), we don't need this as we will pull from db
        # Call writeparam(irecord)
        calcs = {}
        for params_type in ["current_params", "planned_params"]:
            calcs[params_type] = {}
            ccalcs = calcs[params_type]
            params = getattr(case, params_type)
            validate_case_parameters(params)  # modifies params
            dispersed_heat_result = calculate(params, case.common_params, constants)
            read_param_eff_result = read_param_eff(params, case.common_params, constants)
            ccalcs["x"] = 1
            x = 1
