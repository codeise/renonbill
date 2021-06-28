import axios from "axios";
import {fetchUpdateAction} from "./actions"

function getTokens() {
    return axios.post('http://127.0.0.1:8000/api/token/', {"username": "admin", "password": "Renon303"},
        {headers: {'Accept': 'application/json; indent=4'}})
}

function refreshTokens() {
    if (!localStorage.getItem("refresh_token")) {
        return Error("Please make sure you have refresh_token " +
            "saved in localStorage before calling this function: refreshTokens()");
    }
    return axios.post('http://127.0.0.1:8000/api/token/refresh/', {"refresh": localStorage.getItem("refresh_token")},
        {headers: {'Accept': 'application/json; indent=4'}})
}

//TODO: add two parameters: method and data (with default value of null) for the function to be usable both for get and post methods (or any other method)
function fetch(url, dispatch, prefix, preReducerCallback = null) {
    const access_token = localStorage.getItem("access_token");
    if (access_token === null || access_token === "") {
        throw Error("Please make sure you have access_token " +
            "saved in localStorage before calling this function: fetch(url, dispatch, prefix, preReducerCallback = null)");
    }

    dispatch(fetchUpdateAction(prefix, {isLoading: true}))

    const fetchHelper = (access_token) => {
        axios.get(url, {
            headers: {
                'Accept': 'application/json; indent=4',
                'Authorization': 'Bearer ' + access_token
            }
        })
            .then(result => dispatch(fetchUpdateAction(prefix, {
                data: preReducerCallback ? preReducerCallback(result.data) : result.data
            })))
            .catch(error => {
                if (error.response.status === 401) {
                    refreshTokens().then(r => {
                        localStorage.setItem("access_token", r.data['access'])
                        localStorage.setItem("refresh_token", r.data['refresh'])
                        fetchHelper(r.data['access'])
                    })
                } else {
                    dispatch(fetchUpdateAction(prefix, {isError: true, error: error}))
                }
            })
            .then(() => dispatch(fetchUpdateAction(prefix, {isLoading: false})))
    }

    return fetchHelper(access_token);
}

export {fetch, getTokens, refreshTokens}