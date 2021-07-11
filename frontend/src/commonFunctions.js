import axios from "axios";
import {fetchUpdateAction, generalUpdateAction} from "./actions"

function getNewTokens(username, password) {
    return axios.post('http://127.0.0.1:8000/api/token/', {"username": username, "password": password},
        {headers: {'Accept': 'application/json; indent=4'}})
}

function getRefreshedTokens() {
    if (!localStorage.getItem("refresh_token")) {
        return Error("Please make sure you have refresh_token " +
            "saved in localStorage before calling this function: refreshTokens()");
    }
    return axios.post('http://127.0.0.1:8000/api/token/refresh/', {"refresh": localStorage.getItem("refresh_token")},
        {headers: {'Accept': 'application/json; indent=4'}})
}

function login(name, password) {
    return getNewTokens(name, password).then(r => {
        localStorage.setItem("access_token", r.data["access"])
        localStorage.setItem("refresh_token", r.data["refresh"])
        return {...r.data}
    })
}

function fetch(url, method, data = null, dispatch = null, prefix = null, preReducerCallback = null) {
    const access_token = localStorage.getItem("access_token");
    if (access_token === null || access_token === "") {
        throw Error("Please make sure you have access_token saved in localStorage");
    }

    if (dispatch && prefix) dispatch(fetchUpdateAction(prefix, {isLoading: true}))

    const fetchHelper = (access_token) => {
        return axios({
            method: method,
            url: url,
            data: data ? data : [],
            headers: {
                'Accept': 'application/json; indent=4',
                'Authorization': 'Bearer ' + access_token
            }
        }).then(result => {
            if (dispatch && prefix)
                dispatch(fetchUpdateAction(prefix, {
                    data: preReducerCallback ? preReducerCallback(result.data) : result.data
                }))
        })
            .catch(error => {
                    if (error.response.status === 401) {
                        return getRefreshedTokens().then(r => {
                            localStorage.setItem("access_token", r.data["access"])
                            localStorage.setItem("refresh_token", r.data["refresh"])
                            return fetchHelper(r.data["access"])
                        }).catch(error => {
                            if (error.response.status === 401) {
                                return dispatch(generalUpdateAction("refreshTokensFailed", true))
                            }
                        })
                    } else if (dispatch && prefix) {
                        return dispatch(fetchUpdateAction(prefix, {isError: true, error: error}))
                    }
                }
            )
            .then(() => {
                if (dispatch && prefix) return dispatch(fetchUpdateAction(prefix, {isLoading: false}))
            })
    }

    return fetchHelper(access_token);
}

export {fetch, login}