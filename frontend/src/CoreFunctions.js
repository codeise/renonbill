import {fetch} from "./commonFunctions";
import {prefixUpdateAction} from "./actions";
import {BASE_URL} from "./environment_vars";

// if case_ids is null it is implied all cases of the project are taken
function fetchConsumptionData(dispatch, project_id, case_ids = null) {
    return fetch(BASE_URL + "api/consumption_data/", "POST", {
        user_id: localStorage.getItem("user_id"),
        project_id: project_id,
        case_ids: case_ids
    }).then(r => dispatch(prefixUpdateAction("Project_Details_consumptionData", r.data)))
}

function fetchMonteCarloData(dispatch, project_id, number_of_monte_carlo_runs, case_ids = null) {
    return fetch(BASE_URL + "api/monte_carlo/", "POST", {
        user_id: localStorage.getItem("user_id"),
        project_id: project_id,
        case_ids: case_ids,
        number_of_monte_carlo_runs: number_of_monte_carlo_runs
    }).then(r => dispatch(prefixUpdateAction("Project_EngineeringAnalysis_monteCarloData", r.data)))
}

function fetchFinancialAnalysisData(dispatch, project_id, case_ids = null) {
    return fetch(BASE_URL + "api/financial_analysis/", "POST", {
        user_id: localStorage.getItem("user_id"),
        project_id: project_id,
        case_ids: case_ids,
    }).then(r => dispatch(prefixUpdateAction("Project_FinancialAnalysis_financialData", r.data)))
}

function calculate_shape(s_v_ratio, wall_height, floor_count, floor_area) {
    return ((s_v_ratio / 2 - 1 / (wall_height * floor_count)) * Math.sqrt(floor_area)).toFixed(2)
}

function calculate_volume(floor_area, floor_count, wall_height) {
    return floor_area * floor_count * wall_height
}

export {fetchConsumptionData, fetchMonteCarloData, calculate_shape, calculate_volume, fetchFinancialAnalysisData}