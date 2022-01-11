import {calcFetch, dispatchSetField, downloadFile, fetch, financialSaveParamsToDB} from "./commonFunctions";
import {keyValueUpdateAction, prefixUpdateAction} from "./actions";
import {BASE_URL} from "./environment_vars";
import {
    FinancialAnalysis_mcnpvData_default, FinancialAnalysis_npvLabel_default,
    Project_EngineeringAnalysis_monteCarloData_default,
    ProjectRating_updateLabel_default
} from "./defaultState";
import {editProjectParams} from "./Services/Project";

// if case_ids is null it is implied all cases of the project are taken
function fetchConsumptionData(dispatch, project_id, case_ids = null) {
    return calcFetch(dispatch, "consumption_data/", project_id, case_ids,
        "Project_Details_consumptionData").then(r => {
        // if (r.data) { TODO: max_NPV calculation function, for now this is disabled and max_NPV default val is 10000
        //     const max_npv = Math.floor(r.data.intervention_cost * 0.3 * 100 + 0.5) / 100;
        //     dispatchSetField(dispatch, "ProjectRating_params",
        //         "max_NPV", !isNaN(max_npv) ? max_npv : 0)
        // }
    })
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
    const setUpdateLabel = l => dispatch(keyValueUpdateAction("ProjectRating_updateLabel", l))
    setUpdateLabel("Updating...")
    return calcFetch(dispatch, "rating_data/", project_id, case_ids,
        "ProjectRating_data").then(() => setUpdateLabel(ProjectRating_updateLabel_default))
}

function fetchNonEnergyData(dispatch, project_id) {
    return calcFetch(dispatch, "nonenergy_data/", project_id, null,
        "NonEnergyBenefits_outputData")
}

function fetchErvData(dispatch, url, project_id, case_id) {
    return calcFetch(dispatch, url, project_id, [case_id], "Erv_outputData")
}

function fetchReportData(dispatch, project_id) {
    return fetch(BASE_URL + 'api/report_data/', "POST", {
        user_id: localStorage.getItem("user_id"),
        project_id: project_id,
    }).then(r => {
        dispatch(prefixUpdateAction("Report_data", r.data))
        return r
    })
}

function generateReportExcel(project_id, headerLabel, subHeaderLabel) {
    return fetch(BASE_URL + 'api/generate_report_excel/', 'POST',
        {
            user_id: localStorage.getItem("user_id"),
            project_id: project_id,
            headerLabel: headerLabel,
            subHeaderLabel: subHeaderLabel
        }, null, null, null, true)
        .then(r => downloadFile(r.data, "report.xlsx"))
}

function exportProject(project_id, project_name) {
    return fetch(BASE_URL + 'api/export_project/' + project_id, "GET", {
        user_id: localStorage.getItem("user_id"),
        project_id: project_id,
    }, null, null, null, true)
        .then(r => downloadFile(r.data, project_name + project_id + ".json"))
}

function resetReportData(dispatch, project_id) {
    return fetch(BASE_URL + 'api/reset_report_data/', "POST", {
        user_id: localStorage.getItem("user_id"),
        project_id: project_id,
    })
}

// EA: Engineering Analysis
function resetEA(dispatch) {
    dispatch(prefixUpdateAction("Project_EngineeringAnalysis_monteCarloData",
        Project_EngineeringAnalysis_monteCarloData_default))
}

function resetMCNPV(dispatch) {
    dispatch(prefixUpdateAction("FinancialAnalysis_mcnpvData", FinancialAnalysis_mcnpvData_default))
}

function calculate_shape(s_v_ratio, wall_height, floor_count, floor_area) {
    return ((s_v_ratio / 2 - 1 / (wall_height * floor_count)) * Math.sqrt(floor_area)).toFixed(2)
}

function calculate_volume(floor_area, floor_count, wall_height) {
    return floor_area * floor_count * wall_height
}

export {
    fetchConsumptionData,
    fetchMonteCarloData,
    calculate_shape,
    calculate_volume,
    fetchNpvData,
    fetchMCNpvData,
    fetchRatingData,
    fetchNonEnergyData,
    fetchReportData,
    generateReportExcel,
    exportProject,
    fetchErvData,
    resetReportData,
    resetEA,
    resetMCNPV,
}