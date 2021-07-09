import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import {BrowserRouter as Router, Route, Switch,} from "react-router-dom";
import LoginForm from "./LoginForm";
import ReactTest from "./ReactTest";
import Projects from "./Projects";
import {useReducer} from "react";
import {init, reducer} from "./reducer"
import Project from "./Project";
import {refreshTokens, setNewTokens} from "./commonFunctions";
import Button from "react-bootstrap/Button";

function App() {
    const [state, dispatch] = useReducer(reducer, 1, init);

    return (
        <Router>
            <Switch>
                {/*  <Route path="/login">
                    <LoginForm
                        usersLoading={state.App_users.isLoading}
                        usersLoadingError={state.App_users.isError}
                        dispatch={dispatch}
                    />
                </Route>*/}
                <Route exact path="/projects">
                    <Projects state={state} dispatch={dispatch}/>
                </Route>
                <Route exact path="/project">
                    <Project/>
                </Route>
                <Route exact path="/setNewTokens">
                    <div>
                        <Button onClick={() => setNewTokens().then(tokens => console.log(tokens))}/>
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
