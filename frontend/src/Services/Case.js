import {fetch} from "../commonFunctions";
import {prefixUpdateAction} from "../actions";
import {
    Project_EquipmentSetup_dhw_default, Project_EquipmentSetup_envelope_default,
    Project_EquipmentSetup_envelope_default_default,
    Project_EquipmentSetup_heating_default
} from "../defaultState";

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

function deleteCase(case_id) {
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

function onChangeCountry(country, state, dispatch) {
    const caseInfoConstants = state["Project_EditCase_caseInfoConstants"];
    if (caseInfoConstants.data[country]) {
        dispatch(prefixUpdateAction("Project_EditCase_temporaryCase", {
            country: country,
            city: caseInfoConstants.data[country]['cities'][0],
            building_type: caseInfoConstants.data[country]['building_types'][0],
            building_year: caseInfoConstants.data[country]['building_years'][0],
        }))
    }
}

function loadDefaultInput(state, dispatch) {
    const caseInfoConstants = state["Project_EditCase_caseInfoConstants"];
    if (caseInfoConstants.data) {
        onChangeCountry(Object.keys(caseInfoConstants.data)[0], state, dispatch)
    }
    setHeating(state, dispatch, Project_EquipmentSetup_heating_default, Project_EquipmentSetup_heating_default,
        Project_EquipmentSetup_dhw_default, Project_EquipmentSetup_dhw_default, Project_EquipmentSetup_envelope_default_default,
        Project_EquipmentSetup_envelope_default, Project_EquipmentSetup_envelope_default)
}

function setHeating(state, dispatch, heating_current, heating_planned, dhw_current,
                    dhw_planned, envelope_default, envelope_current, envelope_planned) {
    dispatch(prefixUpdateAction("Project_EquipmentSetup_heating_current", heating_current))
    dispatch(prefixUpdateAction("Project_EquipmentSetup_heating_planned", heating_planned))
    dispatch(prefixUpdateAction("Project_EquipmentSetup_dhw_current", dhw_current))
    dispatch(prefixUpdateAction("Project_EquipmentSetup_dhw_planned", dhw_planned))
    dispatch(prefixUpdateAction("Project_EquipmentSetup_envelope_default", envelope_default))
    dispatch(prefixUpdateAction("Project_EquipmentSetup_envelope_current", envelope_current))
    dispatch(prefixUpdateAction("Project_EquipmentSetup_envelope_planned", envelope_planned))
}

export {
    validateCase,
    addCase,
    editCase,
    deleteCase,
    deselectAllCases,
    fetchCases,
    updateSelectedCases,
    onChangeCountry,
    loadDefaultInput
}