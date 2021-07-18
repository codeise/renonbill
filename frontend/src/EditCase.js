import React from "react"
import Row from "react-bootstrap/Row";
import Card from "react-bootstrap/Card";
import Form from "react-bootstrap/Form";
import {Col} from "react-bootstrap";
import ComboBox from "./ComboBox";

function EditCase() {
    return (
        <Card style={{width: '100%', backgroundColor: '#fffffff2'}} className="small-border-radius">
            <Card.Header className="my-card-header bold-headers">
                Case details
            </Card.Header>
            <Card.Body>
                <Form className="font-size-95">
                    <Form.Group as={Row} controlId="formBasicEmail">
                        <Form.Label column sm="4" className="pr-0 pt-0">
                            Country
                        </Form.Label>
                        <Col sm="8">
                            <ComboBox
                                options={["Germany", "Italy", "Spain", "Brazil", "Finland", "Ireland", "Russia"]}/>
                        </Col>
                    </Form.Group>
                    <Form.Group as={Row} controlId="formBasicEmail">
                        <Form.Label column sm="4" className="pr-0 pt-0">
                            City
                        </Form.Label>
                        <Col sm="8">
                            <ComboBox options={["Berlin", "Munich", "Hamburg", "Frankfurt", "Cologne", "Bonn"]}/>
                        </Col>
                    </Form.Group>
                    <Form.Group as={Row} controlId="formBasicEmail">
                        <Form.Label column sm="4" className="pr-0 pt-0">
                            Building Type
                        </Form.Label>
                        <Col sm="5">
                            <ComboBox options={["apartment", "flat"]}/>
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
                            <ComboBox options={["mid", "top"]}/>
                        </Col>
                    </Form.Group>
                    <Form.Group as={Row} controlId="formBasicEmail">
                        <Form.Label column sm="4" className="pr-0 pt-0">
                            Building Year
                        </Form.Label>
                        <Col sm="8">
                            <ComboBox options={["1991-2005", "2006-2021"]}/>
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
                        <Form.Label column sm="4" className="pr-0 pt-0">
                            Num of floors
                        </Form.Label>
                        <Col sm="1">
                            <label></label>
                        </Col>
                        <Col sm="7">
                            <div className="d-flex flex-row-reverse">
                                <div style={{width: "50px"}} className="ml-2">
                                    <Form.Control className="input-style" size="sm" type="text" placeholder="0"/>
                                </div>
                                <Form.Label className="pr-0 pt-0">
                                    Vol
                                </Form.Label>
                                <div style={{width: "50px"}} className="ml-2 mr-3">
                                    <Form.Control className="input-style" size="sm" type="text" placeholder="0"/>
                                </div>
                                <Form.Label className="pr-0 pt-0">
                                    Shape
                                </Form.Label>
                            </div>
                        </Col>
                    </Form.Group>
                    <Form.Group as={Row} controlId="formBasicEmail">
                        <Col sm="7" className="mt-2">
                            <Form.Check aria-label="option 1" label=" Thermal Transmittance"/>
                        </Col>
                    </Form.Group>
                    <Form.Group as={Row}>
                        <Form.Label column sm="4" className="pr-0 pt-0">
                            Bare Wall trans
                        </Form.Label>
                        <Col sm="2">
                            <div style={{width: "50px"}}>
                                <Form.Control className="input-style" size="sm" type="text" placeholder="0"/>
                            </div>
                        </Col>
                        <Col sm="6" className="d-flex flex-row-reverse">
                            <div style={{width: "50px"}} className="ml-4">
                                <Form.Control className="input-style" size="sm" type="text" placeholder="0"/>
                            </div>
                            <Form.Label className="pr-0 pt-0">
                                S/V ratio
                            </Form.Label>
                        </Col>
                    </Form.Group>
                    <Form.Group as={Row}>
                        <Form.Label column sm="4" className="pr-0 pt-0">
                            Bare Roof trans
                        </Form.Label>
                        <Col sm="2">
                            <div style={{width: "50px"}}>
                                <Form.Control className="input-style" size="sm" type="text" placeholder="0"/>
                            </div>
                        </Col>
                        <Col sm="6" className="d-flex flex-row-reverse">
                            <div style={{width: "50px"}} className="ml-4">
                                <Form.Control className="input-style" size="sm" type="text" placeholder="0"/>
                            </div>
                            <Form.Label className="pr-0 pt-0">
                                h
                            </Form.Label>
                        </Col>
                    </Form.Group>
                    <Form.Group as={Row}>
                        <Form.Label column sm="4" className="pr-0 pt-0">
                            Bare Floor trans
                        </Form.Label>
                        <Col sm="8">
                            <div style={{width: "50px"}}>
                                <Form.Control className="input-style" size="sm" type="text" placeholder="0"/>
                            </div>
                        </Col>
                    </Form.Group>
                </Form>

            </Card.Body>
        </Card>
    )
}

export default EditCase