import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import {
    BrowserRouter as Router,
    Switch,
    Route,
} from "react-router-dom";
import LoginForm from "./LoginForm";
import ReactTest from "./ReactTest";
import Projects from "./Projects";
import {useEffect, useReducer} from "react";
import {reducer, init} from "./reducer"
import Project from "./Project";
import axios from "axios";

function App() {
    const [state, dispatch] = useReducer(reducer, 2, init);

    function timeout(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    useEffect(() => {
        const fetchData = async () => {
            try {
                const result = await axios(
                    {
                        method: 'get',
                        url: 'http://127.0.0.1:8000/api/users/',
                        headers: {
                            'Accept': 'application/json; indent=4',
                            'Authorization': 'Basic YWRtaW46UmVub24zMDM='
                        }
                    },
                );
                await timeout(1000);
                throw "Error while loading"
                dispatch({type: "users", users: result.data});
            } catch (error) {
                dispatch({type: "usersLoadingError", error: error});
            }
        };
        fetchData();
    }, []);
    return (
        <Router>
            <div>
                {state.count}
            </div>
            <Switch>
                <Route path="/login">
                    <LoginForm
                        usersLoading={state.usersLoading}
                        usersLoadingError={state.usersLoadingError}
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
