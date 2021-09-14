def vets(param, heating_value_name, dhw_value_name):
    return {
        "current_value": param["current_params"][heating_value_name] + param["current_params"][dhw_value_name],
        "planned_value": param["planned_params"][heating_value_name] + param["planned_params"][dhw_value_name]
    }


def get_mc_q_dict(mc_total_selq_d, mc_total_selq_f, mc_total_selq_e):
    return {
        "mc_q_d": {
            "current": mc_total_selq_d["current_value"],
            "planned": mc_total_selq_d["planned_value"],
            "saveing": mc_total_selq_d["planned_value"] - mc_total_selq_d["current_value"]
        },
        "mc_q_f": {
            "current": mc_total_selq_f["current_value"],
            "planned": mc_total_selq_f["planned_value"],
            "saving": mc_total_selq_f["planned_value"] - mc_total_selq_f["current_value"]
        },
        "mc_q_e": {
            "current": mc_total_selq_e["current_value"],
            "planned": mc_total_selq_e["planned_value"],
            "saving": mc_total_selq_e["planned_value"] - mc_total_selq_e["current_value"]
        },
        "mc_q_total": {
            "current": mc_total_selq_e["current_value"] + mc_total_selq_f["current_value"],
            "planned": mc_total_selq_e["planned_value"] + mc_total_selq_f["planned_value"],
            "saving": mc_total_selq_f["planned_value"] - mc_total_selq_f["current_value"] +
            mc_total_selq_e["planned_value"] - mc_total_selq_e["current_value"]
        }
    }


def get_mc_vc_values(mc_total_vc_f, mc_total_vc_e):
    return {
        "mc_vc_f": {
            "current": mc_total_vc_f["current_value"],
            "planned": mc_total_vc_f["planned_value"],
            "saving": mc_total_vc_f["planned_value"] - mc_total_vc_f["current_value"]
        },
        "mc_vc_e": {
            "current": mc_total_vc_e["current_value"],
            "planned": mc_total_vc_e["planned_value"],
            "saving": mc_total_vc_e["planned_value"] - mc_total_vc_e["current_value"]
        },
        "mc_vc_total": {
            "current": mc_total_vc_f["current_value"] + mc_total_vc_e["current_value"],
            "planned": mc_total_vc_f["planned_value"] + mc_total_vc_e["planned_value"],
            "saving": mc_total_vc_f["planned_value"] - mc_total_vc_f["current_value"] +
            mc_total_vc_e["planned_value"] - mc_total_vc_e["current_value"]
        }
    }


def somme(mc_values, irun, nrun, mc_total_selq_d, mc_total_selq_f, mc_total_selq_e,
          mc_total_vc_f, mc_total_vc_e, mc_total_cost):
    mc_values[irun].update(get_mc_q_dict(mc_total_selq_d, mc_total_selq_f, mc_total_selq_e))
    mc_values[irun].update(get_mc_vc_values(mc_total_vc_f, mc_total_vc_e))
    mc_values[irun].update({
        "mc_total_cost": {
            "current": 0,
            "planned": mc_total_cost,
            "saving": - mc_total_cost
        }
    })

    # todo graph function MCoutisto for each 300th run

    if irun == nrun:
        # todo graph function MCoutisto needs to be called again
        mc_output_values(mc_values)


def mc_output_values(mc_values):
    pass
