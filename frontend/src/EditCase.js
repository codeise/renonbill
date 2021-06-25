import React from "react"
import Row from "react-bootstrap/Row";
import Card from "react-bootstrap/Card";
import Form from "react-bootstrap/Form";
import {Col, ToggleButton, ToggleButtonGroup} from "react-bootstrap";
import ComboBox from "./ComboBox";

function EditCase() {
    return (
        <div className="mt-3">
            <Card style={{width: '30rem'}}>
                <Card.Header>
                    <ToggleButtonGroup variant="warning" type="checkbox">
                        <ToggleButton value={1}>Option 1</ToggleButton>
                        <ToggleButton value={2}>Option 2</ToggleButton>
                        <ToggleButton value={3}>Option 3</ToggleButton>
                    </ToggleButtonGroup>
                </Card.Header>
                <Card.Body>
                    <Form>
                        <Form.Group as={Row} controlId="formBasicEmail">
                            <Form.Label column sm="4" className="pr-0 pt-0">
                                Country
                            </Form.Label>
                            <Col sm="8">
                                <ComboBox options={["Germany","Italy","Spain","Brazil","Finland","Ireland","Russia"]}/>
                            </Col>
                        </Form.Group>
                        <Form.Group as={Row} controlId="formBasicEmail">
                            <Form.Label column sm="4" className="pr-0 pt-0">
                                City
                            </Form.Label>
                            <Col sm="8">
                                <ComboBox options={["Berlin","Munich","Hamburg","Frankfurt","Cologne","Bonn"]}/>
                            </Col>
                        </Form.Group>
                        <Form.Group as={Row} controlId="formBasicEmail">
                            <Form.Label column sm="4" className="pr-0 pt-0">
                                Building Type
                            </Form.Label>
                            <Col sm="5">
                                <ComboBox options={["apartment","flat"]}/>
                            </Col>
                            <Col sm="3">
                                <Form.Control size="sm" type="text" placeholder="Num"/>
                            </Col>
                        </Form.Group>
                        <Form.Group as={Row} controlId="formBasicEmail">
                            <Form.Label column sm="4" className="pr-0 pt-0">
                                Floor Position
                            </Form.Label>
                            <Col sm="8">
                                <ComboBox options={["mid","top"]}/>
                            </Col>
                        </Form.Group>
                        <Form.Group as={Row} controlId="formBasicEmail">
                            <Form.Label column sm="4" className="pr-0 pt-0">
                                Building Year
                            </Form.Label>
                            <Col sm="8">
                                <ComboBox options={["1991-2005","2006-2021"]}/>
                            </Col>
                        </Form.Group>
                        <Form.Group as={Row} controlId="formBasicEmail">
                            <Form.Label column sm="4" className="pr-0 pt-0">
                                Floor(plant) Area
                            </Form.Label>
                            <Col sm="8">
                                <Form.Control size="sm" type="text" placeholder="Area"/>
                            </Col>
                        </Form.Group>
                        <Form.Group as={Row} controlId="formBasicEmail">
                            <Form.Label column sm="5" className="pr-0 pt-0">
                                Thermal Transmittance
                            </Form.Label>
                            <Col sm="7">
                                <Form.Check aria-label="option 1"/>
                            </Col>
                        </Form.Group>
                    </Form>

                </Card.Body>
            </Card>
        </div>
    )
}

export default EditCase