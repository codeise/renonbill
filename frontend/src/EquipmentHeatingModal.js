import {Col, Modal} from "react-bootstrap";
import Button from "react-bootstrap/Button";
import Row from "react-bootstrap/Row";
import Form from "react-bootstrap/Form";
import React from "react";
import ComboBox from "./ComboBox";

function EquipmentHeatingModal(props) {
    return (
        <Modal dialogClassName="modal-90w" show={true} animation={false} onHide={props.handleClose}>
            <Modal.Header closeButton>
                <Modal.Title>Heating Means Setup</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Row className="mb-2 mt-2">
                    <Col sm={3}>
                        <div style={{textAlign:"center"}}>Current</div>
                    </Col>
                    <Col sm={3}>
                        <div style={{textAlign:"center"}}>Planned</div>
                    </Col>
                </Row>
                <Row className="ml-1">
                    <Col sm={6} className="border-top border">
                        <Row>
                            <Col sm={6} className="font-size-95 pl-4">
                                <div className="d-flex mt-4">
                                    <Form.Check
                                        type="radio"
                                        name="test"
                                        id="test1"
                                        label="burner"
                                    />
                                </div>
                                <div className="mt-1 mb-3" style={{width: "200px"}}><ComboBox className="heating-input"/></div>

                                <div className="d-flex">
                                    <div><Form.Check
                                        type="radio"
                                        name="test"
                                        id="test1"
                                        label="pellet stove"
                                    /></div>
                                </div>
                                <div className="d-flex mt-2">
                                    <div><Form.Check
                                        type="radio"
                                        name="test"
                                        id="test1"
                                        label="heat pump"
                                    /></div>
                                </div>
                                <div style={{marginTop: "75px"}}>heat emission
                                    <div className="mt-1" style={{width: "200px"}}><ComboBox className="heating-input"/></div>
                                </div>
                                <div className="mt-5 d-flex">

                                    <div className="mt-2"><Form.Check type="checkbox"/></div>
                                    <div className="mt-2 ml-2">solar heating<br/>(integration)</div>
                                    <div className="solar-heating-small-text">0...1</div>
                                    <div className="ml-4 " style={{width: "50px"}}>
                                        <Form.Control className="heating-input" size="sm" type="text" placeholder="0"/>
                                    </div>
                                </div>
                            </Col>
                            <Col sm={6} className="font-size-95 pl-4">
                                <div className="d-flex mt-4">
                                    <div><Form.Check
                                        type="radio"
                                        name="test"
                                        id="test1"
                                        label="burner"
                                    /></div>
                                </div>
                                <div className="mt-1 mb-3" style={{width: "200px"}}><ComboBox className="heating-input"/></div>

                                <div className="d-flex">
                                    <div><Form.Check
                                        type="radio"
                                        name="test"
                                        id="test1"
                                        label="pellet stove"
                                    /></div>
                                </div>
                                <div className="d-flex mt-2">
                                    <div><Form.Check
                                        type="radio"
                                        name="test"
                                        id="test1"
                                        label="heat pump"
                                    /></div>
                                </div>
                                <div style={{marginTop: "75px"}}>heat emission
                                    <div className="mt-1" style={{width: "200px"}}><ComboBox className="heating-input"/></div>
                                </div>
                                <div className="mt-5 d-flex">
                                    <div className="mt-2"><Form.Check type="checkbox"/></div>
                                    <div className="mt-2 ml-2">solar heating<br/>(integration)</div>
                                    <div className="solar-heating-small-text">0...1</div>
                                    <div className="ml-4 " style={{width: "50px"}}>
                                        <Form.Control className="heating-input" size="sm" type="text" placeholder="0"/>
                                    </div>
                                </div>
                            </Col>
                        </Row>

                    </Col>

                    <Col sm={6}>
                        <div style={{fontSize: "0.9em", backgroundColor: "#f9fddc"}} className="border p-3">
                            1- Type B open chamber heat generators <br/>
                            2- Type C sealed chamber heat generators <br/>
                            3- Gas or diesel heat generators with air blown or premixed modulating burner <br/>
                            4- Condensing gas heat generators <br/>
                            5- Gas or diesel hot air generators with blown or premixed air burner, on-off operator <br/>
                            6- Air-cooled gas hot air generators with sealed chamber with fan in type B or C combustion
                            circuit, on-off operation <br/>
                        </div>
                        <div style={{fontSize: "0.9em", backgroundColor: "#f9fddc"}} className="border p-3 mt-4">
                            1- Radiators <br/>
                            2- Radiators w ThermoStat. Valve <br/>
                            3- Fan coil units <br/>
                            4- Floor panels <br/>
                            5- Ceiling and wall panels <br/>
                            6- Other types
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

export default EquipmentHeatingModal