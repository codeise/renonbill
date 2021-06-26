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
import {useReducer} from "react";
import {reducer, init} from "./reducer"
import Project from "./Project";

function App() {
    const [state, dispatch] = useReducer(reducer, 2, init);

    return (
        <Router>
            <div>
                {state.count}
            </div>
            <Switch>
                <Route path="/login">
                    <LoginForm dispatch={dispatch}/>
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
