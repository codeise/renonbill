import React from "react"
import Card from "react-bootstrap/Card";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import {Col} from "react-bootstrap";
import Button from "react-bootstrap/Button";
import { MDBBtn } from "mdbreact";

function EquipmentSetup() {
    return (
        <Card style={{width: '35rem'}}>
            <Card.Header>
                Equipment Setup
            </Card.Header>
            <Card.Body>
                <Form>
                    <fieldset>
                        <Row className="ml-2 mb-3">
                            <Col sm={2}><Row></Row></Col>
                            <Col sm={3} className="pl-5 center">Current</Col>
                            <Col sm={3} className="center">Planned</Col>
                            <Col sm={4} className="center">Extended Setup</Col>

                        </Row>
                        <Form.Group as={Row} className="ml-2">
                            <Col sm={2}>
                                <Row> burner</Row>
                                <Row>
                                    pellet stove
                                </Row>
                                <Row> heat pump (splitter)</Row>
                            </Col>
                            <Col sm={3} className="pl-5 center">
                                <Form.Check
                                    type="radio"
                                    name="currentHeatingRadios"
                                    id="currentHeatingRadios1"
                                />
                                <Form.Check
                                    type="radio"
                                    name="currentHeatingRadios"
                                    id="currentHeatingRadios2"
                                />
                                <Form.Check
                                    type="radio"
                                    name="currentHeatingRadios"
                                    id="currentHeatingRadios3"
                                />
                            </Col>
                            <Col sm={3} className="center">
                                <Form.Check
                                    type="radio"
                                    name="plannedHeatingRadios"
                                    id="plannedHeatingRadios1"
                                />
                                <Form.Check
                                    type="radio"
                                    name="plannedHeatingRadios"
                                    id="plannedHeatingRadios2"
                                />
                                <Form.Check
                                    type="radio"
                                    name="plannedHeatingRadios"
                                    id="plannedHeatingRadios3"
                                />
                            </Col>
                            <Col sm={4}>
                                <Button variant="warning" className="rotate-vertically vertical-button ml-4">Button</Button>
                            </Col>
                        </Form.Group>
                    </fieldset>
                </Form>

            </Card.Body>
        </Card>)
}

export default EquipmentSetup