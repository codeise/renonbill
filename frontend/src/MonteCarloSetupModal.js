import React, {useState} from "react";
import {Col, Modal} from "react-bootstrap";
import Row from "react-bootstrap/Row";
import Button from "react-bootstrap/Button";
import {dispatchSetField} from "./commonFunctions";
import Form from "react-bootstrap/Form";

function MonteCarloSetupModal(props) {


    return (
        <Modal show={true} animation={false} size="lg" onHide={props.handleClose} dialogClassName="modal-80w">
            <Modal.Header closeButton className="rb-modal-header">
                <Modal.Title className="rb-modal-header-title">DHW Setup</Modal.Title>
            </Modal.Header>
            <Modal.Body className="modal-background">
                <Row className="mb-3">
                    <Col sm={6}>
                        <div className="d-flex">
                            <div>
                                <Form.Check key="simplified"
                                            type="radio"
                                            name=""
                                            id="1"
                                            label="simplified"
                                            value=""
                                            checked=""
                                            onChange={() => {
                                                console.log("changed")
                                            }}
                                />
                                <Form.Check key="c1"
                                            name="geometry"
                                            disabled=""
                                            id=""
                                            label="geometry"
                                            checked=""
                                            onChange=""
                                />
                                <Form.Check key="c2"
                                            name="thermal properties"
                                            disabled=""
                                            id=""
                                            label="thermal properties"
                                            checked=""
                                            onChange=""
                                />
                                <Form.Check key="c3"
                                            name="efficiencies"
                                            disabled=""
                                            id=""
                                            label="efficiencies"
                                            checked=""
                                            onChange=""
                                />
                                <Form.Check key="c4"
                                            name="hot water load"
                                            disabled=""
                                            id=""
                                            label="hot water load"
                                            checked=""
                                            onChange=""
                                />
                                <Form.Check key="c6"
                                            name="environment variability"
                                            disabled=""
                                            id=""
                                            label="environment variability"
                                            checked=""
                                            onChange=""
                                />
                                <Form.Check key="c7"
                                            name="equipment costs"
                                            disabled=""
                                            id=""
                                            label="equipment costs"
                                            checked=""
                                            onChange=""
                                />
                                <Form.Check key="c8"
                                            name="energy cost"
                                            disabled=""
                                            id=""
                                            label="energy cost"
                                            checked=""
                                            onChange=""
                                />
                            </div>
                            <div className="ml-5">
                                <Form.Check key="advanced"
                                            type="radio"
                                            name=""
                                            id="2"
                                            label="advanced"
                                            value=""
                                            checked=""
                                            onChange={() => {
                                                console.log("changed")
                                            }}
                                />
                                <div className="d-flex">
                                    <div className="extra-sm-input">
                                        <Form.Control className="input-style" size="sm" type="text"
                                                      onChange=""
                                                      value=""
                                                      disabled=""
                                                      placeholder="100"/>
                                    </div>
                                    <Form.Label className="ml-2"> %</Form.Label>
                                </div>
                            </div>
                        </div>
                    </Col>

                    <Col sm={6}>

                    </Col>
                </Row>
                <Row>
                </Row>
            </Modal.Body>
            <Modal.Footer>
                <div className="float-right mt-2"><Button className="rb-button rb-green-button"
                                                          onClick={props.handleClose}>Done</Button></div>
            </Modal.Footer>
        </Modal>
    );

}

export default MonteCarloSetupModal