import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import {BrowserRouter as Router, Route, Switch,} from "react-router-dom";
import LoginForm from "./LoginForm";
import ReactTest from "./ReactTest";
import Projects from "./Projects";
import {useReducer} from "react";
import {init, reducer} from "./reducer"
import Project from "./Project";
import ProtectedRoute from "./ProtectedRoute";

function App() {
    const [state, dispatch] = useReducer(reducer, 1, init);

    return (
        <Router>
            <Switch>
                <Route exact path="/login"
                                component={LoginForm} state={state}/>
                <ProtectedRoute exact path="/projects"
                                component={Projects} dispatch={dispatch} state={state}/>
                <ProtectedRoute exact path="/project"
                                component={Project} state={state}/>
                <ProtectedRoute exact path="/"
                                component={ReactTest} state={state}/>
            </Switch>
        </Router>
    );
}

export default App;
