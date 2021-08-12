const Project_EquipmentSetup_heating_default = {
    type: "",
    burner: "",
    emission: "",
    solar_enabled: false,
    solar_value: 0,
}

const Project_EquipmentSetup_dhw_default = {
    type: "",
    gas_burner: "",
    solar_enabled: false,
    solar_value: 0,
};

const Project_EquipmentSetup_envelope_default_default = false

const Project_EquipmentSetup_envelope_default = {
    isInsulatedWalls: false,
    isInsulatedRoof: false,
    isInsulatedFloor: false,
    lw: 0,
    sw: 0,
    lr: 0,
    sr: 0,
    lf: 0,
    sf: 0
}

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
    Home_Users_current_user_constants: null,
    Home_Users_constants_file_name: "",
    Project_cases: {
        data: [],
        isLoading: false,
        isError: false,
        selectedCount: 0,
        selected: []
    },
    Project_EditCase_caseInfoConstants: {
        data: [],
        isLoading: false,
        isError: false
    },
    Project_EditCase_temporaryCase: {
        country: "",
        city: "",
        building_type: "",
        floor_count: 1,
        dwelling_count: 1,
        storey_position: "mid",
        building_year: "",
        floor_area: 0,
        wall_thermal_transmittance: 0,
        roof_thermal_transmittance: 0,
        floor_thermal_transmittance: 0,
        total_surface_area_to_volume_ratio: 0,
        wall_height: 0,
        shape: null,
        volume: null,
    },
    Project_lastAddedCaseID: null,
    Project_EditCase_validationErrors: {},
    Project_EquipmentSetup_heating_current: Project_EquipmentSetup_heating_default,
    Project_EquipmentSetup_heating_planned: Project_EquipmentSetup_heating_default,
    Project_EquipmentSetup_dhw_current: Project_EquipmentSetup_dhw_default,
    Project_EquipmentSetup_dhw_planned: Project_EquipmentSetup_dhw_default,
    Project_EquipmentSetup_envelope_default: Project_EquipmentSetup_envelope_default_default,
    Project_EquipmentSetup_envelope_current: Project_EquipmentSetup_envelope_default,
    Project_EquipmentSetup_envelope_planned: Project_EquipmentSetup_envelope_default
}

export {
    Project_EquipmentSetup_heating_default,
    Project_EquipmentSetup_dhw_default,
    Project_EquipmentSetup_envelope_default_default,
    Project_EquipmentSetup_envelope_default,
    defaultState
}