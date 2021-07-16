const prefixUpdateAction = (prefix, payload) => {
    return {type: 'prefixUpdate', prefix: prefix, payload: payload};
}

const keyValueUpdateAction = (key, value) => {
    return {type: 'keyValueUpdate', key: key, value: value};
}

export {prefixUpdateAction, keyValueUpdateAction}