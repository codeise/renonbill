import React, {Fragment, useState} from "react"
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Card from 'react-bootstrap/Card';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import {
    Link,
} from "react-router-dom";
import {login} from "./commonFunctions";

function LoginForm(props) {
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")

    function onSubmit(e) {
        e.preventDefault()
        login(username, password).then(r => localStorage.setItem("user_id", r.user_id)).catch(error => {
            if (error.response.status === 401) {

            }
        })
    }

    return (
        <Fragment>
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
                                    <Link to="/projects">

                                    </Link>
                                </Form>
                            </Card.Body>
                        </Card>
                    </Row>
                </Container>
            </div>
        </Fragment>
    )
}

export default LoginForm