import axios from "axios";
import {prefixUpdateAction, keyValueUpdateAction} from "./actions"
import _ from "lodash";

function getNewTokens(username, password) {
    return axios.post('http://127.0.0.1:8000/api/token/', {"username": username, "password": password},
        {headers: {'Accept': 'application/json; indent=4'}})
}

function getRefreshedTokens() {
    let refresh_token = localStorage.getItem("refresh_token")
    if (!refresh_token) {
        refresh_token = ""
    }

    return axios.post('http://127.0.0.1:8000/api/token/refresh/', {"refresh": refresh_token},
        {headers: {'Accept': 'application/json; indent=4'}})
}

function login(name, password) {
    return getNewTokens(name, password).then(r => {
        localStorage.setItem("access_token", r.data["access"])
        localStorage.setItem("refresh_token", r.data["refresh"])
        return {...r.data}
    })
}

function fetch(url, method, data = null, dispatch = null, prefix = null, preReducerCallback = null, blob = false) {
    let access_token = localStorage.getItem("access_token");
    if (!access_token) {
        access_token = ""
    }

    if (dispatch && prefix) dispatch(prefixUpdateAction(prefix, {isLoading: true}))

    const fetchHelper = (access_token) => {
        return axios({
            method: method,
            url: url,
            data: data ? data : [],
            responseType: blob ? 'blob' : 'json',
            headers: {
                'Accept': 'application/json; indent=4',
                'Authorization': 'Bearer ' + access_token
            }
        }).then(result => {
            if (dispatch && prefix)
                dispatch(prefixUpdateAction(prefix, {
                    data: preReducerCallback ? preReducerCallback(result.data) : result.data
                }))
            return result
        })
            .catch(error => {
                    if (error.response.status === 401) {
                        return getRefreshedTokens().then(r => {
                            localStorage.setItem("access_token", r.data["access"])
                            localStorage.setItem("refresh_token", r.data["refresh"])
                            return fetchHelper(r.data["access"])
                        }).catch(error => {
                            if (error.response.status === 401 || error.response.status === 400) {
                                dispatch(keyValueUpdateAction("refreshTokensFailed", true))
                            }
                        })
                    } else if (dispatch && prefix) {
                        dispatch(prefixUpdateAction(prefix, {isError: true, error: error}))
                    }
                    return error
                }
            )
            .then(r => {
                if (dispatch && prefix) dispatch(prefixUpdateAction(prefix, {isLoading: false}))
                if (r === undefined || r === null) {
                    return false;
                }
                if (r.response) {
                    return r.response;
                } else {
                    return r;
                }
            })
    }

    return fetchHelper(access_token);
}

function getErrorsHTML(errors) {
    return Object.keys(errors).reduce((acc, key) =>
        acc + key + ": " + errors[key] + (Object.keys(errors).pop() !== errors[key] ? "<br/>" : ""), "")
}

function dispatchSetField(dispatch, prefix, field_name, value) {
    return dispatch(prefixUpdateAction(prefix, {[field_name]: value}))
}

function getPropsAreEqualFunction(getVarsFromState, getPrefix) {
    return (prevProps, nextProps) => {
        return _.isEqual({...prevProps, state: getVarsFromState(prevProps.state, getPrefix(prevProps.prefix ?? null))},
            {...nextProps, state: getVarsFromState(nextProps.state, getPrefix(nextProps.prefix ?? null))})
    }
}

function isString(val) {
    return typeof val === 'string' || val instanceof String
}

function digitValidation(fn, val){
    let current_char
    if(val !== ''){
        current_char = val.charAt(val.length - 1)
        let rest_of_string = val.slice(0, val.length - 1)
        if(!((current_char >= '0' && current_char <= '9') ||
            (current_char === '.' && !rest_of_string.includes('.')))) return false;
    }
    fn();
}

function minMaxValidation(fn, val, min, max) {
    if (isString(val)) {
        if (val === "") {
            val = 0
        } else {
            val = parseFloat(val)
        }
    }
    if (!(val <= max && val >= min)) return false
    fn()
}

export {
    fetch, login, getRefreshedTokens, getErrorsHTML, isString, digitValidation,
    dispatchSetField, getPropsAreEqualFunction, minMaxValidation
}