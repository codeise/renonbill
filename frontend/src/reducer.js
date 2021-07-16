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
        Project_cases: {
            data: [],
            isLoading: false,
            isError: false,
            allSelected: false,
            selectedCount: 0,
            selected: []
        },
        Project_EditCase_case_info_constants: {
            data: [],
            isLoading: false,
            isError: false
        }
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