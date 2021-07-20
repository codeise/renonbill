import {Col, Modal} from "react-bootstrap";
import Button from "react-bootstrap/Button";
import Row from "react-bootstrap/Row";
import React from "react";
import Form from "react-bootstrap/Form";
import ComboBox from "./ComboBox";

function EquipmentEnvelopeModal(props) {
    return (
        <Modal dialogClassName="modal-90w" show={true} animation={false} onHide={props.handleClose}>
            <Modal.Header closeButton className="rb-modal-header">
                <Modal.Title className="rb-modal-header-title">Envelope properties</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Row className="mb-3">
                    <Col sm={5}>
                        <div className="center font-weight-bold" style={{marginLeft: "85px"}}>Current</div>
                    </Col>
                    <Col sm={7} className="d-flex">
                        <div style={{marginLeft:"15px"}}>
                            <Form.Check
                                checkbox="test"
                                id="test1"
                                label="default"
                            />
                        </div>
                        <div className="center font-weight-bold" style={{marginLeft: "135px"}}>Planned</div>
                    </Col>
                </Row>
                <Row>
                    <Col sm={6} className="font-size-95">
                        <Row className="pb-4 border envelope-margins">
                            <Col sm={4} className="pl-4">
                                <div className="d-flex mt-4">
                                    <div className="label-width">Walls</div>
                                    <div><Form.Check
                                        checkbox="test"
                                        id="test1"
                                    /></div>
                                </div>
                                <div className="d-flex mt-4">
                                    <div className="label-width">Roof</div>
                                    <div><Form.Check
                                        checkbox="test"
                                        id="test1"
                                    /></div>
                                </div>
                                <div className="d-flex mt-4">
                                    <div className="label-width">Floor</div>
                                    <div><Form.Check
                                        checkbox="test"
                                        id="test1"
                                    /></div>
                                </div>
                            </Col>
                            <Col sm={4}>
                                <div className="d-flex" style={{marginTop: "18px"}}>
                                    <div className="mr-3">
                                        <div className="lambda">λ</div>
                                        <div className="small-text letter-next-lambda">w =</div>
                                    </div>
                                    <div className="envelope-input">
                                        <Form.Control size="sm" type="text" placeholder="0.03"/>
                                    </div>
                                </div>

                                <div className="d-flex" style={{marginTop: "18px"}}>
                                    <div className="mr-3">
                                        <div className="lambda">λ</div>
                                        <div className="small-text letter-next-lambda">R =</div>
                                    </div>
                                    <div className="envelope-input">
                                        <Form.Control size="sm" type="text" placeholder="0.03"/>
                                    </div>
                                </div>
                                <div className="d-flex" style={{marginTop: "18px"}}>
                                    <div className="mr-3">
                                        <div className="lambda">λ</div>
                                        <div className="small-text letter-next-lambda">F =</div>
                                    </div>
                                    <div className="envelope-input">
                                        <Form.Control size="sm" type="text" placeholder="0.03"/>
                                    </div>
                                </div>
                            </Col>
                            <Col sm={4} className="">
                                <div className="d-flex" style={{marginTop: "18px"}}>
                                    <div className="mr-3">
                                        <div className="lambda">S</div>
                                        <div className="small-text letter-next-lambda">w =</div>
                                    </div>
                                    <div className="envelope-input">
                                        <Form.Control size="sm" type="text" placeholder="0.1"/>
                                    </div>
                                </div>

                                <div className="d-flex" style={{marginTop: "18px"}}>
                                    <div className="mr-3">
                                        <div className="lambda">S</div>
                                        <div className="small-text letter-next-lambda">R =</div>
                                    </div>
                                    <div className="envelope-input">
                                        <Form.Control size="sm" type="text" placeholder="0.1"/>
                                    </div>
                                </div>
                                <div className="d-flex" style={{marginTop: "18px"}}>
                                    <div className="mr-3">
                                        <div className="lambda">S</div>
                                        <div className="small-text letter-next-lambda">F =</div>
                                    </div>
                                    <div className="envelope-input">
                                        <Form.Control size="sm" type="text" placeholder="0.1"/>
                                    </div>
                                </div>
                            </Col>
                        </Row>
                    </Col>
                    <Col sm={6} className="font-size-95">
                        <Row className="pb-4 border envelope-margins">
                            <Col sm={4} className="pl-4">
                                <div className="d-flex mt-4">
                                    <div className="label-width">Walls</div>
                                    <div><Form.Check
                                        checkbox="test"
                                        id="test1"
                                    /></div>
                                </div>
                                <div className="d-flex mt-4">
                                    <div className="label-width">Roof</div>
                                    <div><Form.Check
                                        checkbox="test"
                                        id="test1"
                                    /></div>
                                </div>
                                <div className="d-flex mt-4">
                                    <div className="label-width">Floor</div>
                                    <div><Form.Check
                                        checkbox="test"
                                        id="test1"
                                    /></div>
                                </div>
                            </Col>
                            <Col sm={4} className="">
                                <div className="d-flex" style={{marginTop: "18px"}}>
                                    <div className="mr-3">
                                        <div className="lambda">λ</div>
                                        <div className="small-text letter-next-lambda">w =</div>
                                    </div>
                                    <div className="envelope-input">
                                        <Form.Control size="sm" type="text" placeholder="0.03"/>
                                    </div>
                                </div>

                                <div className="d-flex" style={{marginTop: "18px"}}>
                                    <div className="mr-3">
                                        <div className="lambda">λ</div>
                                        <div className="small-text letter-next-lambda">R =</div>
                                    </div>
                                    <div className="envelope-input">
                                        <Form.Control size="sm" type="text" placeholder="0.03"/>
                                    </div>
                                </div>
                                <div className="d-flex" style={{marginTop: "18px"}}>
                                    <div className="mr-3">
                                        <div className="lambda">λ</div>
                                        <div className="small-text letter-next-lambda">F =</div>
                                    </div>
                                    <div className="envelope-input">
                                        <Form.Control size="sm" type="text" placeholder="0.03"/>
                                    </div>
                                </div>
                            </Col>
                            <Col sm={4} className="">
                                <div className="d-flex" style={{marginTop: "18px"}}>
                                    <div className="mr-3">
                                        <div className="lambda">S</div>
                                        <div className="small-text letter-next-lambda">w =</div>
                                    </div>
                                    <div className="envelope-input">
                                        <Form.Control size="sm" type="text" placeholder="0.1"/>
                                    </div>
                                </div>

                                <div className="d-flex" style={{marginTop: "18px"}}>
                                    <div className="mr-3">
                                        <div className="lambda">S</div>
                                        <div className="small-text letter-next-lambda">R =</div>
                                    </div>
                                    <div className="envelope-input">
                                        <Form.Control size="sm" type="text" placeholder="0.1"/>
                                    </div>
                                </div>
                                <div className="d-flex" style={{marginTop: "18px"}}>
                                    <div className="mr-3">
                                        <div className="lambda">S</div>
                                        <div className="small-text letter-next-lambda">F =</div>
                                    </div>
                                    <div className="envelope-input">
                                        <Form.Control size="sm" type="text" placeholder="0.1"/>
                                    </div>
                                </div>
                            </Col>
                        </Row>
                    </Col>
                </Row>
            </Modal.Body>
            <Modal.Footer>
                <div className="float-right mt-2"><Button className="rb-button rb-green-button">Done</Button></div>
            </Modal.Footer>
        </Modal>
    );

}

export default EquipmentEnvelopeModal