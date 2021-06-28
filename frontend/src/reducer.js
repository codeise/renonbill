function init(initialCount) {
    return {
        App_users: {
            data: [],
            isLoading: false,
            isError: false
        },
        count: initialCount,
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