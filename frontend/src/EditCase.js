import React from "react"
import Row from "react-bootstrap/Row";
import Card from "react-bootstrap/Card";
import Form from "react-bootstrap/Form";
import {Link} from "react-router-dom";
import Button from "react-bootstrap/Button";
import {Col} from "react-bootstrap";

function EditCase() {
    return (
        <div className="mt-3">
                    <Card style={{width: '30rem'}}>
                        <Card.Body>
                            <Card.Text>
                                <Form>
                                    <Form.Group as={Row} controlId="formBasicEmail">
                                        <Form.Label column sm="4" className="pr-0">
                                            Country
                                        </Form.Label>
                                        <Col sm="8">
                                            <Form.Control as="select">
                                                <option>Germany</option>
                                                <option>Italy</option>
                                                <option>Spain</option>
                                                <option>Brazil</option>
                                                <option>Finland</option>
                                                <option>Ireland</option>
                                                <option>Russia</option>
                                            </Form.Control>
                                        </Col>
                                    </Form.Group>
                                    <Form.Group as={Row} controlId="formBasicEmail">
                                        <Form.Label column sm="4" className="pr-0">
                                            City
                                        </Form.Label>
                                        <Col sm="8">
                                            <Form.Control as="select">
                                                <option>Berlin</option>
                                                <option>Munich</option>
                                                <option>Hamburg</option>
                                                <option>Frankfurt</option>
                                                <option>Cologne</option>
                                                <option>Bonn</option>
                                            </Form.Control>
                                        </Col>
                                    </Form.Group>
                                    <Form.Group as={Row} controlId="formBasicEmail">
                                        <Form.Label column sm="4" className="pr-0">
                                            Building Type
                                        </Form.Label>
                                        <Col sm="5">
                                            <Form.Control as="select">
                                                <option>apartment</option>
                                                <option>flat</option>
                                            </Form.Control>
                                        </Col>
                                        <Col sm="3">
                                            <Form.Control type="text" placeholder="Num"/>
                                        </Col>
                                    </Form.Group>
                                    <Form.Group as={Row} controlId="formBasicEmail">
                                        <Form.Label column sm="4" className="pr-0">
                                            Floor Position
                                        </Form.Label>
                                        <Col sm="8">
                                            <Form.Control as="select">
                                                <option>mid</option>
                                                <option>top</option>

                                            </Form.Control>
                                        </Col>
                                    </Form.Group>
                                    <Form.Group as={Row} controlId="formBasicEmail">
                                        <Form.Label column sm="4" className="pr-0">
                                            Building Year
                                        </Form.Label>
                                        <Col sm="8">
                                            <Form.Control as="select">
                                                <option>1991-2005</option>
                                                <option>2006-2021</option>

                                            </Form.Control>
                                        </Col>
                                    </Form.Group>
                                    <Form.Group as={Row} controlId="formBasicEmail">
                                        <Form.Label column sm="4" className="pr-0">
                                            Floor(plant) Area
                                        </Form.Label>
                                        <Col sm="8">
                                            <Form.Control type="text" placeholder="Area"/>
                                        </Col>
                                    </Form.Group>

                                </Form>
                            </Card.Text>

                        </Card.Body>
                    </Card>
        </div>
    )
}

export default EditCase