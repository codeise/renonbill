import {calcFetch, dispatchSetField, fetch} from "./commonFunctions";
import {prefixUpdateAction} from "./actions";
import {BASE_URL} from "./environment_vars";

// if case_ids is null it is implied all cases of the project are taken
function fetchConsumptionData(dispatch, project_id, case_ids = null) {
    return calcFetch(dispatch, "consumption_data/", project_id, case_ids,
        "Project_Details_consumptionData").then(r => dispatchSetField(dispatch, "ProjectRating_params",
        "max_NPV", Math.floor(r.data.intervention_cost * 0.3 * 100 + 0.5) / 100))
}

function fetchMonteCarloData(dispatch, project_id, case_ids = null) {
    return calcFetch(dispatch, "monte_carlo/", project_id, case_ids,
        "Project_EngineeringAnalysis_monteCarloData")
}

function fetchNpvData(dispatch, project_id, case_ids = null) {
    return calcFetch(dispatch, "npv/", project_id, case_ids,
        "FinancialAnalysis_npvData")
}

function fetchMCNpvData(dispatch, project_id, case_ids = null) {
    return calcFetch(dispatch, "mc_npv/", project_id, case_ids,
        "FinancialAnalysis_mcnpvData")
}

function fetchRatingData(dispatch, project_id, case_ids = null) {
    return calcFetch(dispatch, "rating_data/", project_id, case_ids,
        "ProjectRating_data")
}

function fetchNonEnergyData(dispatch, project_id, selected_case_id) {
    return fetch(BASE_URL + 'api/nonenergy_data/', "POST", {
        user_id: localStorage.getItem("user_id"),
        project_id: project_id,
        case_ids: null,
        selected_case_id: selected_case_id,
    }).then(r => {
        dispatch(prefixUpdateAction("NonEnergyBenefits_outputData", r.data))
        return r
    })
}

function calculate_shape(s_v_ratio, wall_height, floor_count, floor_area) {
    return ((s_v_ratio / 2 - 1 / (wall_height * floor_count)) * Math.sqrt(floor_area)).toFixed(2)
}

function calculate_volume(floor_area, floor_count, wall_height) {
    return floor_area * floor_count * wall_height
}

export {
    fetchConsumptionData, fetchMonteCarloData, calculate_shape, calculate_volume, fetchNpvData, fetchMCNpvData,
    fetchRatingData, fetchNonEnergyData
}