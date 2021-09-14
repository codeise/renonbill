def vets(param, heating_value_name, dhw_value_name):
    return {
        "current_value": param["current_params"][heating_value_name] + param["current_params"][dhw_value_name],
        "planned_value": param["planned_params"][heating_value_name] + param["planned_params"][dhw_value_name]
    }


def somme(total_selq_d, total_selq_p, total_selq_f, total_selq_e, total_selq_s, total_vc_f, total_vc_e, total_cost):
    x = 1
