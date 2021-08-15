def init_totals():
    return {
        "current_fuel_energy": 0,
        "planned_fuel_energy": 0,
        "saved_fuel_energy": 0,
        "current_fuel_bill": 0,
        "planned_fuel_bill": 0,
        "saved_fuel_bill": 0,
        "current_electric_energy": 0,
        "planned_electric_energy": 0,
        "saved_electric_energy": 0,
        "current_electric_bill": 0,
        "planned_electric_bill": 0,
        "saved_electric_bill": 0,
        "current_heating_energy_loss": 0,
        "planned_heating_energy_loss": 0,
        "saved_heating_energy_loss": 0,
        "current_dhw_energy_loss": 0,
        "planned_dhw_energy_loss": 0,
        "saved_dhw_energy_loss": 0
    }


# calc_dispersed_eff = cdf
def costifissi_cos_val(cdf, cos_val, npv_values):
    npv_v_c = npv_values["vc_values"]["current_params"]
    npv_v_p = npv_values["vc_values"]["planned_params"]
    cos_val["current_fuel_energy"] = cdf["current_params"]["selq_f"] + cdf["current_params"]["selqDHW_f"]
    cos_val["planned_fuel_energy"] = cdf["planned_params"]["selq_f"] + cdf["planned_params"]["selqDHW_f"]
    cos_val["saved_fuel_energy"] = cos_val["current_fuel_energy"] - cos_val["planned_fuel_energy"]
    cos_val["current_fuel_bill"] = npv_v_c["selVC_f"] + npv_v_c["selVCDHW_f"]
    cos_val["planned_fuel_bill"] = npv_v_p["selVC_f"] + npv_v_p["selVCDHW_f"]
    cos_val["saved_fuel_bill"] = cos_val["current_fuel_bill"] - cos_val["planned_fuel_bill"]
    cos_val["current_electric_energy"] = cdf["current_params"]["selq_e"] + cdf["current_params"]["selqDHW_e"]
    cos_val["planned_electric_energy"] = cdf["planned_params"]["selq_e"] + cdf["planned_params"]["selqDHW_e"]
    cos_val["saved_electric_energy"] = cos_val["current_electric_energy"] - cos_val["planned_electric_energy"]
    cos_val["current_electric_bill"] = npv_v_c["selVC_e"] + npv_v_c["selVCDHW_e"]
    cos_val["planned_electric_bill"] = npv_v_p["selVC_e"] + npv_v_p["selVCDHW_e"]
    cos_val["saved_electric_bill"] = cos_val["current_electric_bill"] - cos_val["planned_electric_bill"]
    cos_val["current_heating_energy_loss"] = cdf["current_params"]["selq_d"]
    cos_val["planned_heating_energy_loss"] = cdf["planned_params"]["selq_d"]
    cos_val["saved_heating_energy_loss"] = cos_val["current_heating_energy_loss"] - cos_val[
        "planned_heating_energy_loss"]
    cos_val["current_dhw_energy_loss"] = cdf["current_params"]["selqDHW_d"]
    cos_val["planned_dhw_energy_loss"] = cdf["planned_params"]["selqDHW_d"]
    cos_val["saved_dhw_energy_loss"] = cos_val["current_dhw_energy_loss"] - cos_val["planned_dhw_energy_loss"]


# costifissi_total_values = ctv
def costifissi_report_fill_total(ctv, report):
    report["total_current_fuel_energy"] = ctv["current_fuel_energy"] / 3.6
    report["total_planned_fuel_energy"] = ctv["planned_fuel_energy"] / 3.6
    report["total_saved_fuel_energy"] = ctv["saved_fuel_energy"] / 3.6
    report["total_current_fuel_bill"] = ctv["current_fuel_bill"]
    report["total_planned_fuel_bill"] = ctv["planned_fuel_bill"]
    report["total_saved_fuel_bill"] = ctv["saved_fuel_bill"]
    report["total_current_electric_energy"] = ctv["current_electric_energy"] / 3.6
    report["total_planned_electric_energy"] = ctv["planned_electric_energy"] / 3.6
    report["total_saved_electric_energy"] = ctv["saved_electric_energy"] / 3.6
    report["total_current_electric_bill"] = ctv["current_electric_bill"]
    report["total_planned_electric_bill"] = ctv["planned_electric_bill"]
    report["total_saved_electric_bill"] = ctv["saved_electric_bill"]
    report["total_current_heating_energy_loss"] = ctv["current_heating_energy_loss"] / 3.6
    report["total_planned_heating_energy_loss"] = ctv["planned_heating_energy_loss"] / 3.6
    report["total_saved_heating_energy_loss"] = ctv["saved_heating_energy_loss"] / 3.6
    report["total_current_dhw_energy_loss"] = ctv["current_dhw_energy_loss"] / 3.6
    report["total_planned_dhw_energy_loss"] = ctv["planned_dhw_energy_loss"] / 3.6
    report["total_saved_dhw_energy_loss"] = ctv["saved_dhw_energy_loss"] / 3.6


# costifissi_case_values = ccv
def costifissi_report_fill(ccv, i, report):
    report[i] = {}
    ri = report[i]
    ri["current_fuel_energy"] = ccv[i]["current_fuel_energy"] / 3.6
    ri["planned_fuel_energy"] = ccv[i]["planned_fuel_energy"] / 3.6
    ri["saved_fuel_energy"] = ccv[i]["saved_fuel_energy"] / 3.6
    ri["current_fuel_bill"] = ccv[i]["current_fuel_bill"]
    ri["planned_fuel_bill"] = ccv[i]["planned_fuel_bill"]
    ri["saved_fuel_bill"] = ccv[i]["saved_fuel_bill"]
    ri["current_electric_energy"] = ccv[i]["current_electric_energy"] / 3.6
    ri["planned_electric_energy"] = ccv[i]["planned_electric_energy"] / 3.6
    ri["saved_electric_energy"] = ccv[i]["saved_electric_energy"] / 3.6
    ri["current_electric_bill"] = ccv[i]["current_electric_bill"]
    ri["planned_electric_bill"] = ccv[i]["planned_electric_bill"]
    ri["saved_electric_bill"] = ccv[i]["saved_electric_bill"]
    ri["current_heating_energy_loss"] = ccv[i]["current_heating_energy_loss"] / 3.6
    ri["planned_heating_energy_loss"] = ccv[i]["planned_heating_energy_loss"] / 3.6
    ri["saved_heating_energy_loss"] = ccv[i]["saved_heating_energy_loss"] / 3.6
    ri["current_dhw_energy_loss"] = ccv[i]["current_dhw_energy_loss"] / 3.6
    ri["planned_dhw_energy_loss"] = ccv[i]["planned_dhw_energy_loss"] / 3.6
    ri["saved_dhw_energy_loss"] = ccv[i]["saved_dhw_energy_loss"] / 3.6


# costifissi_case_values = ccv, costifissi_total_values = ctv
def costifissi_totals(ccv, ctv, i):
    ctv["current_fuel_energy"] = ctv["current_fuel_energy"] + ccv[i]["current_fuel_energy"]
    ctv["planned_fuel_energy"] = ctv["planned_fuel_energy"] + ccv[i]["planned_fuel_energy"]
    ctv["saved_fuel_energy"] = ctv["saved_fuel_energy"] + ccv[i]["saved_fuel_energy"]
    ctv["current_fuel_bill"] = ctv["current_fuel_bill"] + ccv[i]["current_fuel_bill"]
    ctv["planned_fuel_bill"] = ctv["planned_fuel_bill"] + ccv[i]["planned_fuel_bill"]
    ctv["saved_fuel_bill"] = ctv["saved_fuel_bill"] + ccv[i]["saved_fuel_bill"]
    ctv["current_electric_energy"] = ctv["current_electric_energy"] + ccv[i]["current_electric_energy"]
    ctv["planned_electric_energy"] = ctv["planned_electric_energy"] + ccv[i]["planned_electric_energy"]
    ctv["saved_electric_energy"] = ctv["saved_electric_energy"] + ccv[i]["saved_electric_energy"]
    ctv["current_electric_bill"] = ctv["current_electric_bill"] + ccv[i]["current_electric_bill"]
    ctv["planned_electric_bill"] = ctv["planned_electric_bill"] + ccv[i]["planned_electric_bill"]
    ctv["saved_electric_bill"] = ctv["saved_electric_bill"] + ccv[i]["saved_electric_bill"]
    ctv["current_heating_energy_loss"] = ctv["current_heating_energy_loss"] + ccv[i]["current_heating_energy_loss"]
    ctv["planned_heating_energy_loss"] = ctv["planned_heating_energy_loss"] + ccv[i]["planned_heating_energy_loss"]
    ctv["saved_heating_energy_loss"] = ctv["saved_heating_energy_loss"] + ccv[i]["saved_heating_energy_loss"]
    ctv["current_dhw_energy_loss"] = ctv["current_dhw_energy_loss"] + ccv[i]["current_dhw_energy_loss"]
    ctv["planned_dhw_energy_loss"] = ctv["planned_dhw_energy_loss"] + ccv[i]["planned_dhw_energy_loss"]
    ctv["saved_dhw_energy_loss"] = ctv["saved_dhw_energy_loss"] + ccv[i]["saved_dhw_energy_loss"]
