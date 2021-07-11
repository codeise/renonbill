import React, {useEffect, useState} from 'react';
import {Route, Redirect} from 'react-router-dom';
import {home_route, login_route} from "./constants";
import axios from "axios";

const AuthenticatedRoute = ({component: Component, state, ...rest}) => {
    return (
        <Route {...rest} render={
            props => {
                if (!state.refreshTokensFailed) {
                    return <Component state={state} {...rest} {...props} />
                } else {
                    return <Redirect to={login_route}/>
                }
            }
        }/>
    )
}

const OnlyGuestRoute = ({component: Component, state, ...rest}) => {
    const [authRedirect, setAuthRedirect] = useState(false)

    useEffect(() => {
        let access_token = localStorage.getItem("access_token");
        if (!access_token) access_token = ""
        axios({
            method: 'POST',
            url: 'http://127.0.0.1:8000/api/auth_test/',
            data: {},
            headers: {'Accept': 'application/json; indent=4', 'Authorization': 'Bearer ' + access_token}
        }).then(r => setAuthRedirect(true)).catch(error => {})
    }, [])

    return (
        <Route {...rest} render={
            props => {
                return !authRedirect ? <Component state={state} {...rest} {...props} /> : <Redirect to={home_route}/>
            }
        }/>
    )
}

export {AuthenticatedRoute, OnlyGuestRoute};