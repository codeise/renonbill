import {Col, Modal} from "react-bootstrap";
import Button from "react-bootstrap/Button";
import Row from "react-bootstrap/Row";
import Form from "react-bootstrap/Form";
import React from "react";
import ComboBox from "./ComboBox";
import {prefixUpdateAction} from "./actions";
import {dispatchSetField} from "./commonFunctions";

function EquipmentHeatingModal(props) {
    const heating_prefix = "Project_EquipmentSetup_EquipmentHeating_";
    const heating_current = props.state[heating_prefix + "current"]
    const heating_planned = props.state[heating_prefix + "planned"]
    return (
        <Modal dialogClassName="modal-90w" show={true} animation={false} onHide={props.handleClose}>
            <Modal.Header closeButton className="rb-modal-header">
                <Modal.Title className="rb-modal-header-title">Heating Means Setup</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Row className="mb-2 mt-2">
                    <Col sm={7}>
                        <Row>
                            <Col sm={6}>
                                <div style={{textAlign: "center"}} className="font-weight-bold">Current</div>
                            </Col>
                            <Col sm={6}>
                                <div style={{textAlign: "center"}} className="font-weight-bold">Planned</div>
                            </Col>
                        </Row>
                    </Col>
                </Row>
                <Row className="ml-0">
                    <Col sm={7} className="border-top border">
                        <Row>
                            <Col sm={6} className="font-size-95 pl-4 mt-3">
                                <Form.Check
                                    type="radio"
                                    name="test"
                                    id="test1"
                                    label="burner" className="mt-4"
                                />
                                <ComboBox className="mb-3 modal-input"/>
                                <Form.Check
                                    type="radio"
                                    name="test"
                                    id="test1"
                                    label="pellet stove"
                                />
                                <Form.Check
                                    type="radio"
                                    name="test"
                                    id="test1"
                                    label="heat pump"
                                    className="mt-2"
                                />

                                <div style={{marginTop: "115px"}}>heat emission
                                    <ComboBox className="mt-1 modal-input" value={heating_current.emission}
                                              onChange={e => dispatchSetField(props.dispatch, heating_prefix + "current",
                                                  "emission", e.target.value)}
                                              options={["a", "b", "c"]}/>
                                </div>
                                <div className="mt-4 d-flex">

                                    <div className="mt-2"><Form.Check type="checkbox"/></div>
                                    <div className="ml-2">solar heating<br/>(integration)</div>
                                    <div className="ml-4 mt-1 " style={{width: "50px"}}>
                                        <Form.Control className="input-style" size="sm" type="text"
                                                      placeholder="0...1"/>
                                    </div>
                                </div>
                            </Col>
                            <Col sm={6} className="font-size-95 pl-4 mt-3">
                                <Form.Check
                                    type="radio"
                                    name="test"
                                    id="test1"
                                    label="burner"
                                    className="mt-4"
                                />

                                <ComboBox className="mb-3 modal-input"/>

                                <Form.Check
                                    type="radio"
                                    name="test"
                                    id="test1"
                                    label="pellet stove"
                                />
                                <Form.Check
                                    type="radio"
                                    name="test"
                                    id="test1"
                                    label="heat pump" className="mt-2"
                                />
                                <div style={{marginTop: "115px"}}>heat emission
                                    <ComboBox className="mt-1 modal-input"/>
                                </div>
                                <div className="mt-4 d-flex">
                                    <div className="mt-2"><Form.Check type="checkbox"/></div>
                                    <div className="ml-2">solar heating<br/>(integration)</div>
                                    <div className="ml-4 mt-1" style={{width: "50px"}}>
                                        <Form.Control className="input-style" size="sm" type="text"
                                                      placeholder="0...1"/>
                                    </div>
                                </div>
                            </Col>
                        </Row>

                    </Col>

                    <Col sm={5}>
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