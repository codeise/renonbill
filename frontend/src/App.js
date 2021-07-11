import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import {BrowserRouter as Router, Route, Switch,} from "react-router-dom";
import LoginForm from "./LoginForm";
import ReactTest from "./ReactTest";
import Projects from "./Projects";
import {useReducer} from "react";
import {init, reducer} from "./reducer"
import Project from "./Project";
import {AuthenticatedRoute} from "./AuthRoutes";

function App() {
    const [state, dispatch] = useReducer(reducer, 1, init);

    return (
        <Router>
            <Switch>
                <Route exact path="/login">
                    <LoginForm dispatch={dispatch} state={state}/>
                </Route>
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
