import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import {BrowserRouter as Router, Route, Switch,} from "react-router-dom";
import Login from "./Login";
import ReactTest from "./ReactTest";
import Projects from "./Projects";
import {useReducer} from "react";
import {init, reducer} from "./reducer"
import Project from "./Project";
import {AuthenticatedRoute, OnlyGuestRoute} from "./AuthRoutes";
import Home from "./Home";

function App() {
    const [state, dispatch] = useReducer(reducer, 1, init);

    return (
        <Router>
            <Switch>
                <OnlyGuestRoute exact path="/login"
                            component={Login} dispatch={dispatch} state={state}/>
                <AuthenticatedRoute exact path="/home"
                            component={Home} dispatch={dispatch} state={state}/>
                <AuthenticatedRoute exact path="/projects"
                            component={Projects} dispatch={dispatch} state={state}/>
                <AuthenticatedRoute exact path="/projects"
                            component={Projects} dispatch={dispatch} state={state}/>
                <AuthenticatedRoute exact path="/projects"
                            component={Projects} dispatch={dispatch} state={state}/>
                <AuthenticatedRoute exact path="/project/:id"
                            component={Project} dispatch={dispatch} state={state}/>
                <AuthenticatedRoute exact path="/" component={ReactTest}/>
            </Switch>
        </Router>
    );
}

export default App;
