function init(initialCount) {
    return {
        count: initialCount,
        users: [],
        usersLoading: true,
        usersLoadingError: null
    };
}

function reducer(state, action) {
    switch (action.type) {
        case 'increment':
            return {count: state.count + 1};
        case 'users':
            return {...state, users: action.users, usersLoading: false};
        case 'usersLoadingError':
            return {...state, usersLoadingError: action.error.message};
        default:
            throw new Error();
    }
}

export {init, reducer}