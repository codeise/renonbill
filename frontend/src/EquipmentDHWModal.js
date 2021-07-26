import React from "react";
import {Col, Modal} from "react-bootstrap";
import Form from "react-bootstrap/Form";
import ComboBox from "./ComboBox";
import Row from "react-bootstrap/Row";
import Button from "react-bootstrap/Button";

function EquipmentDHWModal(props) {
    return (
        <Modal show={true} animation={false} size="lg" onHide={props.handleClose}>
            <Modal.Header closeButton className="rb-modal-header">
                <Modal.Title className="rb-modal-header-title">DHW Setup</Modal.Title>
            </Modal.Header>
            <Modal.Body className="modal-background">
                <Row className="mb-3">
                    <Col sm={6}>
                        <div className="center font-weight-bold" style={{marginLeft: "-35px"}}>Current</div>
                    </Col>
                    <Col sm={6}>
                        <div className="center font-weight-bold" style={{marginLeft: "-35px"}}>Planned</div>
                    </Col>
                </Row>
                <Row>
                    <Col sm={6} className="font-size-95 ">
                        <div className="border p-3 pl-5 pr-2">
                            <Form.Check
                                type="radio"
                                name="test"
                                id="test1"
                                label="no dedicated DHW setup"
                                className="mt-4"
                            />
                            <Form.Check
                                type="radio"
                                name="test"
                                id="test1"
                                label="electric boiler"
                                className="mt-2"
                            />
                            <Form.Check
                                type="radio"
                                name="test"
                                id="test1"
                                label="gas burner"
                                className="mt-2"
                            />
                            <ComboBox className="mt-1 mb-3 modal-input"/>

                            <Form.Check
                                type="radio"
                                name="test"
                                id="test1"
                                label="heat pump"
                                className="mt-2"
                            />
                            <div className="mt-2 d-flex">
                                <div className="mt-2"><Form.Check type="checkbox"/></div>
                                <div className="ml-2">solar heating<br/>(integration)</div>
                                <div className="ml-4 mt-1" style={{width: "50px"}}>
                                    <Form.Control className="input-style" size="sm" type="text" placeholder="0...1"/>
                                </div>
                            </div>
                        </div>
                    </Col>

                    <Col sm={6} className="font-size-95">
                        <div className="border p-3 pl-5">
                            <Form.Check
                                type="radio"
                                name="test"
                                id="test1"
                                label="no dedicated DHW setup"
                                className="mt-4"
                            />
                            <Form.Check
                                type="radio"
                                name="test"
                                id="test1"
                                label="electric boiler"
                                className="mt-2"
                            />
                            <Form.Check
                                type="radio"
                                name="test"
                                id="test1"
                                label="gas burner"
                                className="mt-2"
                            />
                            <ComboBox className="mt-1 modal-input"/>

                            <Form.Check
                                type="radio"
                                name="test"
                                id="test1"
                                label="heat pump"
                                className="mt-4"
                            />
                            <div className="mt-2 d-flex">
                                <div className="mt-2"><Form.Check type="checkbox"/></div>
                                <div className="ml-2">solar heating<br/>(integration)</div>
                                <div className="ml-4 mt-1" style={{width: "50px"}}>
                                    <Form.Control className="input-style" size="sm" type="text" placeholder="0...1"/>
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