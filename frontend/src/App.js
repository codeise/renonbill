import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import {BrowserRouter as Router, Route, Switch,} from "react-router-dom";
import LoginForm from "./LoginForm";
import ReactTest from "./ReactTest";
import Projects from "./Projects";
import {useEffect, useReducer} from "react";
import {init, reducer} from "./reducer"
import Project from "./Project";
import {fetch, getTokens} from "./commonFunctions"

function App() {
    const [state, dispatch] = useReducer(reducer, 2, init);

    useEffect(() => {
        getTokens().then(r => {
            console.log("tokens: ", r.data)
            localStorage.setItem("access_token", r.data.access)
            localStorage.setItem("refresh_token", r.data.refresh)
            fetch('http://127.0.0.1:8000/api/users/', dispatch, "App_users")
        })
    }, [])

    useEffect(() => {
        console.log("state: ", state)
    })

    return (
        <Router>
            <div>
                <ul>
                    {
                        state.App_users.isLoading ?
                            (
                                <div>loading</div>
                            )
                            :
                            (
                                state.App_users.data.map(item => (
                                    <li key={item.url}>
                                        <a href={item.url}>{item.username}</a>
                                    </li>
                                ))
                            )
                    }
                </ul>
            </div>
            {/*<Switch>*/}
            {/*    <Route path="/login">*/}
            {/*        <LoginForm*/}
            {/*            usersLoading={state.App_users.isLoading}*/}
            {/*            usersLoadingError={state.App_users.isError}*/}
            {/*            dispatch={dispatch}*/}
            {/*        />*/}
            {/*    </Route>*/}
            {/*    <Route exact path="/projects">*/}
            {/*        <Projects/>*/}
            {/*    </Route>*/}
            {/*    <Route exact path="/project">*/}
            {/*        <Project/>*/}
            {/*    </Route>*/}
            {/*    <Route path="/">*/}
            {/*        <ReactTest/>*/}
            {/*    </Route>*/}
            {/*</Switch>*/}
        </Router>
    );
}

export default App;
