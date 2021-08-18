import {dispatchSetField, fetch} from "../commonFunctions";
import {prefixUpdateAction} from "../actions";
import {
    defaultState,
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

function editCase(case_id, project_id, common, current, planned) {
    return fetch('http://127.0.0.1:8000/api/cases/' + case_id, "PUT", {
        project_id: project_id,
        common_params: common,
        current_params: current,
        planned_params: planned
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
    dispatchSetField(dispatch, "Project_EditCase_temporaryCase", "discount_rate", 0)
    dispatchSetField(dispatch, "Project_EditCase_temporaryCase", "thermal_transmittance_check", false)
    const defaultHeatingState = {
        ...Project_EquipmentSetup_heating_default,
        ...Project_EquipmentSetup_dhw_default,
        ...Project_EquipmentSetup_envelope_default,
        ...Project_EquipmentSetup_envelope_default_default
    }
    setHeating(state, dispatch, defaultHeatingState, defaultHeatingState);
}

function setHeating(state, dispatch, current, planned) {
    function getHeating(obj) {
        return {
            heating_type: obj.heating_type ?? "",
            burner_type: obj.burner_type ?? "",
            emitter_type: obj.emitter_type ?? "",
            solar_check: obj.solar_check ?? false,
            solar_perc: obj.solar_perc ?? 0,
        }
    }

    function getDHW(obj) {
        return {
            DHW_type: obj.DHW_type ?? "",
            DHW_burner_type: obj.DHW_burner_type ?? "",
            DHW_solar_check: obj.DHW_solar_check ?? false,
            DHW_solar_perc: obj.DHW_solar_perc ?? 0,
        }
    }

    function getEnvelope(obj) {
        return {
            wall_insulation_check: obj.wall_insulation_check ?? false,
            roof_insulation_check: obj.roof_insulation_check ?? false,
            floor_insulation_check: obj.floor_insulation_check ?? false,
            wall_thickness: obj.wall_thickness ?? 0,
            roof_thickness: obj.roof_thickness ?? 0,
            floor_thickness: obj.floor_thickness ?? 0,
            wall_envelope_thermal_conductivity: obj.wall_envelope_thermal_conductivity ?? 0,
            roof_envelope_thermal_conductivity: obj.roof_envelope_thermal_conductivity ?? 0,
            floor_envelope_thermal_conductivity: obj.floor_envelope_thermal_conductivity ?? 0
        }
    }

    dispatch(prefixUpdateAction("Project_EquipmentSetup_heating_current", getHeating(current)))
    dispatch(prefixUpdateAction("Project_EquipmentSetup_heating_planned", getHeating(planned)))
    dispatch(prefixUpdateAction("Project_EquipmentSetup_dhw_current", getDHW(current)))
    dispatch(prefixUpdateAction("Project_EquipmentSetup_dhw_planned", getDHW(planned)))
    dispatch(prefixUpdateAction("Project_EquipmentSetup_envelope_default", current.window_flag))
    dispatch(prefixUpdateAction("Project_EquipmentSetup_envelope_current", getEnvelope(current)))
    dispatch(prefixUpdateAction("Project_EquipmentSetup_envelope_planned", getEnvelope(planned)))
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
    loadDefaultInput,
    setHeating
}