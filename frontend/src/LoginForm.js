import React, {Fragment, useEffect, useState} from "react"
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Card from 'react-bootstrap/Card';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import {
    Link, Redirect,
} from "react-router-dom";
import {login} from "./commonFunctions";
import {generalUpdateAction} from "./actions";
import axios from "axios";

function LoginForm(props) {
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [authRedirect, setAuthRedirect] = useState(false)

    const auth_redirect_route = "/projects"

    useEffect(() => {
        let access_token = localStorage.getItem("access_token");
        if (!access_token) access_token = ""
        axios({
            method: 'POST',
            url: 'http://127.0.0.1:8000/api/auth_test/',
            data: {},
            headers: {'Accept': 'application/json; indent=4', 'Authorization': 'Bearer ' + access_token}
        }).then(r => setAuthRedirect(true)).catch(error => {})
    }, [])

    function onSubmit(e) {
        e.preventDefault()
        login(username, password).then(r => {
            props.dispatch(generalUpdateAction("refreshTokensFailed", false))
            localStorage.setItem("user_id", r.user_id)
            setAuthRedirect(true)
        }).catch(error => {
            console.log(error)
            if (error.response && error.response.status === 401) {
                window.location.reload()
            }
        })
    }

    return (
        !authRedirect ? <Fragment>
            <div className="gray-background">
                <Container className="d-flex vh-100">
                    <Row className="m-auto">
                        <Card style={{width: '25rem'}}>
                            <Card.Body>
                                <Card.Title>Login</Card.Title>
                                <Form onSubmit={onSubmit}>
                                    <Form.Group controlId="formBasicEmail">
                                        <Form.Label>Email address</Form.Label>
                                        <Form.Control type="text" name="username" placeholder="Enter username"
                                                      onChange={e => setUsername(e.target.value)} value={username}/>
                                    </Form.Group>

                                    <Form.Group controlId="formBasicPassword">
                                        <Form.Label>Password</Form.Label>
                                        <Form.Control type="password" name="password" placeholder="Password"
                                                      onChange={e => setPassword(e.target.value)} value={password}/>
                                    </Form.Group>
                                    <Button variant="primary" type="submit">
                                        Submit
                                    </Button>
                                </Form>
                            </Card.Body>
                        </Card>
                    </Row>
                </Container>
            </div>
        </Fragment> : <Redirect to={auth_redirect_route}/>
    )
}

export default LoginForm