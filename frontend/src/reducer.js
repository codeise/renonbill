function init(a) {
    return {
        Projects_projects: {
            data: [],
            isLoading: false,
            isError: false
        },
    };
}

function reducer(state, action) {
    if (typeof (action) === 'function') {
        return action(state);
    }

    switch (action.type) {
        case 'fetchUpdate':
            return {...state, [action.prefix]: {...state[action.prefix], ...action.payload}};
        default:
            throw new Error();
    }
}

export {init, reducer}