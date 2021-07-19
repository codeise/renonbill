import {fetch} from "../commonFunctions";
import {prefixUpdateAction} from "../actions";

function validateCase(caseObj) {
    let {numberOfApartments, floorPlantArea} = caseObj;
    let errors = {};
    if (numberOfApartments <= 0) {
        errors.numberOfApartments = "Number of apartments must be positive"
    }
    if (floorPlantArea < 10) {
        errors.floorPlantArea = "Floor plant area must be >= 10"
    }

    return errors
}

function addCase(project_id, data) {
    return fetch('http://127.0.0.1:8000/api/cases/', "POST", {
        project_id: project_id,
        common_params: data,
        current_params: {},
        planned_params: {}
    })
}

function editCase(case_id, project_id, data) {
    return fetch('http://127.0.0.1:8000/api/cases/' + case_id, "PUT", {
        project_id: project_id,
        common_params: data,
        current_params: {},
        planned_params: {}
    })
}

function deleteCase(case_id){
    return fetch('http://127.0.0.1:8000/api/cases/' + case_id, "DELETE")
}

function updateSelectedCases(dispatch, selectedCount, selectedRows) {
    dispatch(prefixUpdateAction("Project_cases", {
        selectedCount: selectedCount,
        selected: selectedRows
    }));
}

function deselectAllCases(dispatch) {
    updateSelectedCases(dispatch, 0, [])
}

function fetchCases(project_id, dispatch) {
    return fetch('http://127.0.0.1:8000/api/project_cases/' + project_id, "GET", {}, dispatch,
        "Project_cases")
}

export {validateCase, addCase, editCase, deleteCase, deselectAllCases, fetchCases, updateSelectedCases}