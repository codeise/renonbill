const fetchUpdateAction = (prefix, payload) => {
    return {type: 'fetchUpdate', prefix: prefix, payload: payload};
}

const generalUpdateAction = (key, value) => {
    return {type: 'generalUpdate', key: key, value: value};
}

export {fetchUpdateAction, generalUpdateAction}