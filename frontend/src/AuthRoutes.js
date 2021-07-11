import React from 'react';
import {Route, Redirect} from 'react-router-dom';

const AuthenticatedRoute = ({component: Component, state, ...rest}) => {
    return (
        <Route {...rest} render={
            props => {
                if (!state.refreshTokensFailed) {
                    return <Component state={state} {...rest} {...props} />
                } else {
                    return <Redirect to='/login'/>
                }
            }
        }/>
    )
}

export {AuthenticatedRoute};