import React from "react"
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Card from "react-bootstrap/Card";
import Form from "react-bootstrap/Form";
import {Link} from "react-router-dom";
import Button from "react-bootstrap/Button";

function Projects() {
    return (
        <Container className="d-flex vh-100">
            <Row className="m-auto">
                <Card style={{width: '25rem'}}>
                    <Card.Body>
                        <Card.Title>Projects</Card.Title>
                        <br/>
                        <Card.Text>
                            <Form.Group controlId="exampleForm.ControlSelect1">
                                <Form.Label>Select the project that you want to work on:</Form.Label>
                                <Form.Control as="select">
                                    <option>Project 1</option>
                                    <option>Project 2</option>
                                    <option>Project 3</option>
                                    <option>Project 4</option>
                                    <option>Project 5</option>
                                </Form.Control>
                            </Form.Group>
                            <Button variant="info" style={{float: 'right'}}>OK</Button>
                        </Card.Text>

                    </Card.Body>
                </Card>
            </Row>
        </Container>
    )
}
export default Projects