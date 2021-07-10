import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import {BrowserRouter as Router, Route, Switch,} from "react-router-dom";
import LoginForm from "./LoginForm";
import ReactTest from "./ReactTest";
import Projects from "./Projects";
import {useReducer} from "react";
import {init, reducer} from "./reducer"
import Project from "./Project";
import {refreshTokens} from "./commonFunctions";
import Button from "react-bootstrap/Button";

function App() {
    const [state, dispatch] = useReducer(reducer, 1, init);

    return (
        <Router>
            <Switch>
                <Route exact path="/login">
                    <LoginForm/>
                </Route>
                <Route exact path="/projects">
                    <Projects state={state} dispatch={dispatch}/>
                </Route>
                <Route exact path="/project">
                    <Project/>
                </Route>
                <Route exact path="/refreshTokens">
                    <div>
                        <Button onClick={() => refreshTokens().then(tokens => console.log(tokens))}/>
                    </div>
                </Route>
                <Route exact path="/">
                    <ReactTest/>
                </Route>
            </Switch>
        </Router>
    );
}

export default App;
