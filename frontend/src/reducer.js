function init(a) {
    return {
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
            buildingType: "",
            numberOfFloors: 1,
            numberOfApartments: 1,
            floorPosition: "mid",
            buildingYear: "",
            floorPlantArea: 0,
            bareWallTrans: 0,
            bareRoofTrans: 0,
            bareFloorTrans: 0,
            svRatio: 0,
            height: 0,
            shape: null,
            volume: null,
        },
        Project_lastAddedCaseID: null,
        Project_EditCase_validationErrors: {},
        Project_EquipmentSetup_EquipmentHeating_current: {
            type: "",
            burner: "",
            emission: "",
            solar: null
        },
        Project_EquipmentSetup_EquipmentHeating_planned: {
            type: "",
            burner: "",
            emission: null,
            solar: null
        },
    };
}

function reducer(state, action) {
    if (typeof (action) === 'function') {
        return action(state);
    }

    switch (action.type) {
        case 'prefixUpdate':
            return {...state, [action.prefix]: {...state[action.prefix], ...action.payload}};
        case 'keyValueUpdate':
            return {...state, [action.key]: action.value};
        default:
            throw new Error();
    }
}

export {init, reducer}