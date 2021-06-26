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
                <Route path="/projects">
                    <Projects/>
                </Route>
                <Route path="/">
                    <ReactTest/>
                </Route>
            </Switch>
        </Router>
    );
}

export default App;
