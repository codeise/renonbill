import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import {
  BrowserRouter as Router,
  Switch,
  Route,
  Link
} from "react-router-dom";
import LoginForm from "./LoginForm";
import ReactTest from "./ReactTest";

function App() {
  return (
      <Router>

        <Switch>
          <Route path="/login">
            <LoginForm />
          </Route>
            <Route path="/">
                <ReactTest />
            </Route>
        </Switch>
      </Router>
  );
}

export default App;
