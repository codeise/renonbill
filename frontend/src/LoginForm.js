import React, {Fragment} from "react"
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Card from 'react-bootstrap/Card';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import {
    Link,
} from "react-router-dom";
import {getTokens} from "./commonFunctions";

function LoginForm(props) {
    function onSubmit() {
        getTokens().then(r => {
            console.log("tokens: ", r.data)
            localStorage.setItem("access_token", r.data.access)
            localStorage.setItem("refresh_token", r.data.refresh)
        })
    }

    return (
        <Fragment>
            {props.usersLoadingError && <div>Something went wrong ... ({props.usersLoadingError})</div>}
            {
                props.usersLoading ?
                    (<div>Loading ...</div>)
                    :
                    (
                        <div className="gray-background">
                            <Container className="d-flex vh-100">
                                <Row className="m-auto">
                                    <Card style={{width: '25rem'}}>
                                        <Card.Body>
                                            <Card.Title>Login</Card.Title>
                                            <Form>
                                                <Form.Group controlId="formBasicEmail">
                                                    <Form.Label>Email address</Form.Label>
                                                    <Form.Control type="email" placeholder="Enter email"/>
                                                    <Form.Text className="text-muted">
                                                        We'll never share your email with anyone else.
                                                    </Form.Text>
                                                </Form.Group>

                                                <Form.Group controlId="formBasicPassword">
                                                    <Form.Label>Password</Form.Label>
                                                    <Form.Control type="password" placeholder="Password"/>
                                                </Form.Group>
                                                <Button variant="primary"
                                                        onClick={onSubmit}>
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
                    )
            }
        </Fragment>
    )
}

export default LoginForm