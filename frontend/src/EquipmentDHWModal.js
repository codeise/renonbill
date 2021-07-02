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
                    <Col sm={6} className="border-top border-right pl-4">
                        <div className="d-flex mt-4">
                            <div className="label-width">no dedicated DHW setup</div>
                            <div><Form.Check
                                type="radio"
                                name="test"
                                id="test1"
                            /></div>
                        </div>
                        <div className="d-flex mt-2">
                            <div className="label-width">electric boiler</div>
                            <div><Form.Check
                                type="radio"
                                name="test"
                                id="test1"
                            /></div>
                        </div>
                        <div className="d-flex mt-4">
                            <div className="label-width">gas burner</div>
                            <div><Form.Check
                                type="radio"
                                name="test"
                                id="test1"
                            /></div>
                        </div>
                        <div className="mt-1 mb-3" style={{width: "200px"}}><ComboBox/></div>

                        <div className="d-flex mt-4">
                            <div className="label-width">heat pump</div>
                            <div><Form.Check
                                type="radio"
                                name="test"
                                id="test1"
                            /></div>
                        </div>
                        <div className="mt-5 d-flex">
                            <div>solar heating<br/>(integration)</div>
                            <div className="ml-3 mt-2"><Form.Check type="checkbox"/></div>
                            <div className="solar-heating-small-text">0...1</div>
                            <div className="ml-4 " style={{width: "50px"}}>
                                <Form.Control size="sm" type="text" placeholder="0"/>
                            </div>
                        </div>


                    </Col>
                    <Col sm={6} className="border-top pl-4">
                        <div className="d-flex mt-4">
                            <div className="label-width">no dedicated DHW setup</div>
                            <div><Form.Check
                                type="radio"
                                name="test"
                                id="test1"
                            /></div>
                        </div>
                        <div className="d-flex mt-2">
                            <div className="label-width">electric boiler</div>
                            <div><Form.Check
                                type="radio"
                                name="test"
                                id="test1"
                            /></div>
                        </div>
                        <div className="d-flex mt-4">
                            <div className="label-width">gas burner</div>
                            <div><Form.Check
                                type="radio"
                                name="test"
                                id="test1"
                            /></div>
                        </div>
                        <div className="mt-1 mb-3" style={{width: "200px"}}><ComboBox/></div>

                        <div className="d-flex mt-4">
                            <div className="label-width">heat pump</div>
                            <div><Form.Check
                                type="radio"
                                name="test"
                                id="test1"
                            /></div>
                        </div>
                        <div className="mt-5 d-flex">
                            <div>solar heating<br/>(integration)</div>
                            <div className="ml-3 mt-2"><Form.Check type="checkbox"/></div>
                            <div className="solar-heating-small-text">0...1</div>
                            <div className="ml-4 " style={{width: "50px"}}>
                                <Form.Control size="sm" type="text" placeholder="0"/>
                            </div>
                        </div>
                    </Col>
                </Row>
            </Modal.Body>
            <Modal.Footer>
                <div className="float-right mt-2"> <Button variant="success">Done</Button></div>
            </Modal.Footer>
        </Modal>
    );

}

export default EquipmentDHWModal