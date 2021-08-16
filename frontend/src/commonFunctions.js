import axios from "axios";
import {prefixUpdateAction, keyValueUpdateAction} from "./actions"
import Form from "react-bootstrap/Form";
import React from "react";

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

function equipmentModalGetCheckbox(radio, i, length, dhw_prefix, state, dispatch, type, column_name) {
    let className = "";
    let first_radio = i === 0;
    if (first_radio) {
        className = "mt-4";
    } else if (i === length - 1) {
        className = "mt-2";
    }
    return <Form.Check key={i}
                       type="radio"
                       name={radio.name}
                       id={radio.id}
                       label={radio.label}
                       value={radio.value}
                       className={className}
                       checked={radio.value === state[dhw_prefix + type][column_name]}
                       onChange={e => {
                           dispatchSetField(dispatch, dhw_prefix + type,
                               "burner_type", e.target.value)
                       }}
    />;
}

function getErrorsHTML(errors) {
    return Object.keys(errors).reduce((acc, key) =>
        acc + key + ": " + errors[key] + (Object.keys(errors).pop() !== errors[key] ? "<br/>" : ""), "")
}

function dispatchSetField(dispatch, prefix, field_name, value) {
    return dispatch(prefixUpdateAction(prefix, {[field_name]: value}))
}

export {fetch, login, getRefreshedTokens, getErrorsHTML, dispatchSetField, equipmentModalGetCheckbox}