import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import {BrowserRouter as Router, Route, Switch,} from "react-router-dom";
import LoginForm from "./LoginForm";
import ReactTest from "./ReactTest";
import Projects from "./Projects";
import {useEffect, useReducer} from "react";
import {init, reducer} from "./reducer"
import Project from "./Project";
import {FetchUsers} from "./hooks";

function App() {
    const [state, dispatch] = useReducer(reducer, 2, init);
    const [{data, isLoading, isError}, doFetch] = FetchUsers();
    useEffect(() => {
        doFetch('http://127.0.0.1:8000/api/users/')
    }, [doFetch])
    return (
        <Router>
            <div>
                {
                    console.log(data)
                }
                {state.count}
                <ul>
                    {
                        isLoading ?
                            (
                                <div>loading</div>
                            )
                            :
                            (
                                data.map(item => (
                                    <li key={item.url}>
                                        <a href={item.url}>{item.username}</a>
                                    </li>
                                ))
                            )
                    }
                </ul>
            </div>
            <Switch>
                <Route path="/login">
                    <LoginForm
                        usersLoading={isLoading}
                        usersLoadingError={isError}
                        dispatch={dispatch}
                    />
                </Route>
                <Route exact path="/projects">
                    <Projects/>
                </Route>
                <Route exact path="/project">
                    <Project/>
                </Route>
                <Route path="/">
                    <ReactTest/>
                </Route>
            </Switch>
        </Router>
    );
}

export default App;
