import operator


def vets(param, heating_value_name, dhw_value_name):
    return {
        "current_value": param["current_params"][heating_value_name] + param["current_params"][dhw_value_name],
        "planned_value": param["planned_params"][heating_value_name] + param["planned_params"][dhw_value_name]
    }


def init_mc_dict(mc_total_selq_d, mc_total_selq_f, mc_total_selq_e, mc_total_vc_f, mc_total_vc_e, mc_total_cost):
    return {
        "current": {
            "mc_q_d": mc_total_selq_d["current_value"],
            "mc_q_f": mc_total_selq_f["current_value"],
            "mc_q_e": mc_total_selq_e["current_value"],
            "mc_q_total": mc_total_selq_e["current_value"] + mc_total_selq_f["current_value"],
            "mc_vc_f": mc_total_vc_f["current_value"],
            "mc_vc_e": mc_total_vc_e["current_value"],
            "mc_vc_total": mc_total_vc_f["current_value"] + mc_total_vc_e["current_value"],
            "mc_total_cost": 0
        },
        "planned": {
            "mc_q_d": mc_total_selq_d["planned_value"],
            "mc_q_f": mc_total_selq_f["planned_value"],
            "mc_q_e": mc_total_selq_e["planned_value"],
            "mc_q_total": mc_total_selq_e["planned_value"] + mc_total_selq_f["planned_value"],
            "mc_vc_f": mc_total_vc_f["planned_value"],
            "mc_vc_e": mc_total_vc_e["planned_value"],
            "mc_vc_total": mc_total_vc_f["planned_value"] + mc_total_vc_e["planned_value"],
            "mc_total_cost": mc_total_cost
        },
        "saving": {
            "mc_q_d": mc_total_selq_d["planned_value"] - mc_total_selq_d["current_value"],
            "mc_q_f": mc_total_selq_f["planned_value"] - mc_total_selq_f["current_value"],
            "mc_q_e": mc_total_selq_e["planned_value"] - mc_total_selq_e["current_value"],
            "mc_q_total": mc_total_selq_f["planned_value"] - mc_total_selq_f["current_value"] +
            mc_total_selq_e["planned_value"] - mc_total_selq_e["current_value"],
            "mc_vc_f": mc_total_vc_f["planned_value"] - mc_total_vc_f["current_value"],
            "mc_vc_e": mc_total_vc_e["planned_value"] - mc_total_vc_e["current_value"],
            "mc_vc_total": mc_total_vc_f["planned_value"] - mc_total_vc_f["current_value"] +
            mc_total_vc_e["planned_value"] - mc_total_vc_e["current_value"],
            "mc_total_cost": - mc_total_cost
        }
    }


def somme(mc_values, irun, nrun, project, mc_total_selq_d, mc_total_selq_f, mc_total_selq_e,
          mc_total_vc_f, mc_total_vc_e, mc_total_cost):
    mc_values[irun].update(init_mc_dict(mc_total_selq_d, mc_total_selq_f, mc_total_selq_e,
                                        mc_total_vc_f, mc_total_vc_e, mc_total_cost))

    # todo graph function MCoutisto for each 300th run

    if irun == nrun:
        # todo graph function MCoutisto needs to be called again
        mc_output_values(mc_values, nrun, project)


def mc_output_values(mc_values, nrun, project):
    mm_values = init_mm_values()
    erate = 0
    verate = {}
    for i in range(1, nrun + 1):
        for name in ["current", "planned", "saving"]:
            mm_values[name]["mm_d"] += mc_values[i][name]["mc_q_d"] / nrun
            mm_values[name]["mm_f"] += mc_values[i][name]["mc_q_f"] / nrun
            mm_values[name]["mm_e"] += mc_values[i][name]["mc_q_e"] / nrun
            mm_values[name]["mm_total"] += mc_values[i][name]["mc_q_total"] / nrun
            mm_values[name]["mm_vc_f"] += mc_values[i][name]["mc_vc_f"] / nrun
            mm_values[name]["mm_vc_e"] += mc_values[i][name]["mc_vc_e"] / nrun
            mm_values[name]["mm_vc_total"] += mc_values[i][name]["mc_vc_total"] / nrun
            mm_values[name]["mm_cost_total"] += mc_values[i][name]["mc_total_cost"] / nrun

        if mc_values[i]["current"]["mc_q_total"] != 0:
            erate += mc_values[i]["saving"]["mc_q_total"] / mc_values[i]["current"]["mc_q_total"] / nrun
            verate[i] = mc_values[i]["saving"]["mc_q_total"] / mc_values[i]["current"]["mc_q_total"]

    # todo add erate into pubrating here
    erate_cb952 = confidence_bound(verate, project)
    # todo put erate_cb952 into pubrating

    
    x = 1


def init_mm_values():
    return {
        "current": {
            "mm_d": 0,
            "mm_f": 0,
            "mm_e": 0,
            "mm_total": 0,
            "mm_vc_f": 0,
            "mm_vc_e": 0,
            "mm_vc_total": 0,
            "mm_cost_total": 0
        },
        "planned": {
            "mm_d": 0,
            "mm_f": 0,
            "mm_e": 0,
            "mm_total": 0,
            "mm_vc_f": 0,
            "mm_vc_e": 0,
            "mm_vc_total": 0,
            "mm_cost_total": 0
        },
        "saving": {
            "mm_d": 0,
            "mm_f": 0,
            "mm_e": 0,
            "mm_total": 0,
            "mm_vc_f": 0,
            "mm_vc_e": 0,
            "mm_vc_total": 0,
            "mm_cost_total": 0
        }
    }


def confidence_bound(verate, project):
    tmp = project.params["confidence_level"] / 100
    conf = tmp + (1 - tmp) / 2
    tmp_arr = sorted(verate.items(), key=operator.itemgetter(1), reverse=True)
    index1 = round((1 - conf) * len(tmp_arr) + 0.5) - 1
    index2 = round(conf * len(tmp_arr) + 0.5) - 1
    cb1 = tmp_arr[index1][1]
    cb2 = tmp_arr[index2][1]
    return abs(cb1 - cb2) / 2
