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
import Project from "./Project";

function App() {
  return (
      <Router>
        <Switch>
            <Route path="/login">
            <LoginForm />
            </Route>
            <Route exact path="/projects">
                <Projects />
            </Route>
            <Route exact path="/project">
                <Project />
            </Route>
            <Route path="/">
                <ReactTest />
            </Route>
        </Switch>
      </Router>
  );
}

export default App;
