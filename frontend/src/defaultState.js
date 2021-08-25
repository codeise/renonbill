const Project_EquipmentSetup_heating_default = {
    heating_type: "1",
    burner_type: "1",
    emitter_type: "1",
    solar_check: false,
    solar_perc: 0,
}

const Project_EquipmentSetup_dhw_default = {
    DHW_type: "0",
    DHW_burner_type: "1",
    DHW_solar_check: false,
    DHW_solar_perc: 0,
};

const Project_EquipmentSetup_envelope_default_default = false

const Project_EquipmentSetup_envelope_default = {
    wall_insulation_check: false,
    roof_insulation_check: false,
    floor_insulation_check: false,
    wall_thickness: 0.1,
    roof_thickness: 0.1,
    floor_thickness: 0.1,
    wall_envelope_thermal_conductivity: 0.03,
    roof_envelope_thermal_conductivity: 0.03,
    floor_envelope_thermal_conductivity: 0.03,
    window_transmittance_value: 3, // Envelope properties
    window_to_surface_area_ratio: 0.1, // Envelope properties
}

const Project_EditCase_temporaryCase_default = {
    country: "",
    city: "",
    building_type: "",
    floor_count: 1,
    dwelling_count: 1,
    storey_position: "mid",
    building_year: "",
    floor_area: 100,
    thermal_transmittance_check: false,
    wall_thermal_transmittance: 0,
    roof_thermal_transmittance: 0,
    floor_thermal_transmittance: 0,
    total_surface_area_to_volume_ratio: 0,
    wall_height: 0,
    discount_rate: 0,
    shape: null,
    volume: null,
}

const default_project_params = {
    "loan_rate": 5,
    "loan_check": true,
    "return_time": 0,
    "unit_option": "optionkwh",
    "loan_amount_%": 85,
    "incentives_check": true,
    "loan_refund_years": 20,
    "incentives_amount_%": 60,
    "incentives_refund_years": 15
};

const defaultState = {
    refreshTokensFailed: false,
    Home_Projects_projects: {
        data: [],
        isLoading: false,
        isError: false
    },
    Home_Users_users: {
        data: [],
        isLoading: false,
        isError: false
    },
    Home_Users_current_user: null,
    Home_Users_constants: null,
    Home_Users_constants_file_name: "",
    Project_params: default_project_params,
    Project_country: null,
    Project_CasesTable_cases: {
        data: [],
        isLoading: false,
        isError: false,
        selectedCount: 0,
        selected: []
    },
    Project_CasesTable_lastAddedCaseID: null,
    Project_CasesTable_disabled: false,
    Project_EditCase_caseInfoConstants: {
        data: [],
        isLoading: false,
        isError: false
    },
    Project_EditCase_temporaryCase: Project_EditCase_temporaryCase_default,
    Project_EditCase_validationErrors: {},
    Project_EquipmentSetup_heating_current: Project_EquipmentSetup_heating_default,
    Project_EquipmentSetup_heating_planned: Project_EquipmentSetup_heating_default,
    Project_EquipmentSetup_dhw_current: Project_EquipmentSetup_dhw_default,
    Project_EquipmentSetup_dhw_planned: Project_EquipmentSetup_dhw_default,
    Project_EquipmentSetup_envelope_default: Project_EquipmentSetup_envelope_default_default,
    Project_EquipmentSetup_envelope_current: Project_EquipmentSetup_envelope_default,
    Project_EquipmentSetup_envelope_planned: Project_EquipmentSetup_envelope_default,
    Project_Details_CasesTable_lastAddedCaseID: null,
    Project_Details_CasesTable_disabled: false,
    Project_Details_consumptionData: {}
}

const default_case_common_params = {
    churn_rate: 0,
    default_churn_rate: 0,
    churn_rate_95: 0,
    default_churn_rate_95: 0,
}

const default_case_current_params = {
    ...Project_EquipmentSetup_heating_default,
    ...Project_EquipmentSetup_dhw_default,
    ...Project_EquipmentSetup_envelope_default_default,
    ...Project_EquipmentSetup_envelope_default,
}

const default_case_planned_params = {
    ...Project_EquipmentSetup_heating_default,
    ...Project_EquipmentSetup_dhw_default,
    ...Project_EquipmentSetup_envelope_default_default,
    ...Project_EquipmentSetup_envelope_default
}

export {
    Project_EquipmentSetup_heating_default,
    Project_EquipmentSetup_dhw_default,
    Project_EquipmentSetup_envelope_default_default,
    Project_EquipmentSetup_envelope_default,
    defaultState,
    default_case_common_params,
    default_case_current_params,
    default_case_planned_params,
    default_project_params
}