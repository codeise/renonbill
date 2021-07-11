import React from 'react';
import {Route, Redirect} from 'react-router-dom';

const ProtectedRoute = ({component: Component, state, ...rest}) => {
    return (
        <Route {...rest} render={
            props => {
                if (!state.refreshTokensFailed) {
                    console.log("boom1!")
                    return <Component {...rest} {...props} />
                } else {
                    console.log("boom2!")
                    return <Redirect to='/login'/>
                }
            }
        }/>
    )
}

export default ProtectedRoute;