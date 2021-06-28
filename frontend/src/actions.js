const fetchUpdateAction = (prefix, payload) => {
    return {type: 'fetchUpdate', prefix: prefix, payload: payload};
}

export {fetchUpdateAction}