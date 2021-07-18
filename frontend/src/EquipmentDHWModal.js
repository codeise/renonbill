import React from "react";
import {Col, Modal} from "react-bootstrap";
import Form from "react-bootstrap/Form";
import ComboBox from "./ComboBox";
import Row from "react-bootstrap/Row";
import Button from "react-bootstrap/Button";

function EquipmentDHWModal(props) {
    return (
        <Modal show={true} animation={false} size="lg" onHide={props.handleClose}>
            <Modal.Header closeButton>
                <Modal.Title>DHW Setup</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Row className="mb-3">
                    <Col sm={6}>
                        <div className="center font-weight-bold" style={{marginLeft: "-35px"}}>current</div>
                    </Col>
                    <Col sm={6}>
                        <div className="center font-weight-bold" style={{marginLeft: "-35px"}}>planned</div>
                    </Col>
                </Row>
                <Row>

                    <Col sm={6} className="pl-4 font-size-95">
                        <div className="border p-3 pl-5">
                            <div className="d-flex mt-4">
                                <div><Form.Check
                                    type="radio"
                                    name="test"
                                    id="test1"
                                    label="no dedicated DHW setup"
                                /></div>
                            </div>
                            <div className="d-flex mt-2">
                                <div><Form.Check
                                    type="radio"
                                    name="test"
                                    id="test1"
                                    label="electric boiler"
                                /></div>
                            </div>
                            <div className="d-flex mt-2">
                                <div><Form.Check
                                    type="radio"
                                    name="test"
                                    id="test1"
                                    label="gas burner"
                                /></div>
                            </div>
                            <ComboBox className="mt-1 mb-3 modal-input"/>

                            <div className="d-flex mt-4">
                                <div><Form.Check
                                    type="radio"
                                    name="test"
                                    id="test1"
                                    label="heat pump"
                                /></div>
                            </div>
                            <div className="mt-5 d-flex">
                                <div className="mt-2"><Form.Check type="checkbox"/></div>
                                <div className="mt-2 ml-2">solar heating<br/>(integration)</div>
                                <div className="solar-heating-small-text">0...1</div>
                                <div className="ml-4 " style={{width: "50px"}}>
                                    <Form.Control className="input-style" size="sm" type="text" placeholder="0"/>
                                </div>
                            </div>
                        </div>
                    </Col>

                    <Col sm={6} className="font-size-95">
                        <div className="border p-3 pl-5 ">
                            <div className="d-flex mt-4">
                                <div><Form.Check
                                    type="radio"
                                    name="test"
                                    id="test1"
                                    label="no dedicated DHW setup"
                                /></div>
                            </div>
                            <div className="d-flex mt-2">
                                <div><Form.Check
                                    type="radio"
                                    name="test"
                                    id="test1"
                                    label="electric boiler"
                                /></div>
                            </div>
                            <div className="d-flex mt-2">
                                <div><Form.Check
                                    type="radio"
                                    name="test"
                                    id="test1"
                                    label="gas burner"
                                /></div>
                            </div>
                            <ComboBox className="mt-1 modal-input"/>

                            <div className="d-flex mt-4">
                                <div><Form.Check
                                    type="radio"
                                    name="test"
                                    id="test1"
                                    label="heat pump"
                                /></div>
                            </div>
                            <div className="mt-5 d-flex">
                                <div className="mt-2"><Form.Check type="checkbox"/></div>
                                <div className="mt-2 ml-2">solar heating<br/>(integration)</div>
                                <div className="solar-heating-small-text">0...1</div>
                                <div className="ml-4 " style={{width: "50px"}}>
                                    <Form.Control className="input-style" size="sm" type="text" placeholder="0"/>
                                </div>
                            </div>
                        </div>
                    </Col>
                </Row>
            </Modal.Body>
            <Modal.Footer>
                <div className="float-right mt-2"><Button className="rb-button rb-green-button">Done</Button></div>
            </Modal.Footer>
        </Modal>
    );

}

export default EquipmentDHWModal