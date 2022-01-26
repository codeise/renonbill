const prefixUpdateAction = (prefix, payload) => {
    return {type: 'prefixUpdate', prefix: prefix, payload: payload};
}

const keyValueUpdateAction = (key, value) => {
    return {type: 'keyValueUpdate', key: key, value: value};
}
const arrayUpdateAction = (prefix, payload) => {
    return {type: 'arrayUpdate', prefix: prefix, payload: payload};
}
export {prefixUpdateAction, keyValueUpdateAction,arrayUpdateAction}