import {Col, Modal} from "react-bootstrap";
import Button from "react-bootstrap/Button";
import AddProjectForm from "./AddProjectForm";
import Row from "react-bootstrap/Row";
import Form from "react-bootstrap/Form";
import React from "react";
import ComboBox from "./ComboBox";

function AddProjectModal(props) {
    return (
        <Modal dialogClassName="modal-90w" show={true} animation={false} onHide={props.handleClose}>
            <Modal.Header closeButton>
                <Modal.Title>Test</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Row className="mb-3">
                    <Col sm={3}>
                        <div className="center font-weight-bold" style={{marginLeft: "85px"}}>current</div>
                    </Col>
                    <Col sm={3}>
                        <div className="center font-weight-bold" style={{marginLeft: "85px"}}>planned</div>
                    </Col>
                </Row>
                <Row>
                    <Col sm={3} className="border-top border-right pl-4">
                        <div className="d-flex mt-4">
                            <div className="label-width">burner</div>
                            <div><Form.Check
                                type="radio"
                                name="test"
                                id="test1"
                            /></div>
                        </div>
                        <div className="mt-1 mb-3" style={{width: "200px"}}><ComboBox/></div>
                        <div className="d-flex">
                            <div className="label-width">pellet stove</div>
                            <div><Form.Check
                                type="radio"
                                name="test"
                                id="test1"
                            /></div>
                        </div>
                        <div className="d-flex mt-2">
                            <div className="label-width">heat pump</div>
                            <div><Form.Check
                                type="radio"
                                name="test"
                                id="test1"
                            /></div>
                        </div>
                        <div style={{marginTop: "75px"}}>heat emission
                            <div className="mt-1" style={{width: "200px"}}><ComboBox/></div>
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
                    <Col sm={3} className="border-top pl-4">
                        <div className="d-flex mt-4">
                            <div className="label-width">burner</div>
                            <div><Form.Check
                                type="radio"
                                name="test"
                                id="test1"
                            /></div>
                        </div>
                        <div className="mt-1 mb-3" style={{width: "200px"}}><ComboBox/></div>
                        <div className="d-flex">
                            <div className="label-width">pellet stove</div>
                            <div><Form.Check
                                type="radio"
                                name="test"
                                id="test1"
                            /></div>
                        </div>
                        <div className="d-flex mt-2">
                            <div className="label-width">heat pump</div>
                            <div><Form.Check
                                type="radio"
                                name="test"
                                id="test1"
                            /></div>
                        </div>
                        <div style={{marginTop: "75px"}}>heat emission
                            <div className="mt-1" style={{width: "200px"}}><ComboBox/></div>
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
                    <Col sm={6}>
                        <div style={{fontSize: "0.9em",backgroundColor:"#f9fddc"}} className="border p-3">
                            1- Type B open chamber heat generators <br/>
                            2- Type C sealed chamber heat generators <br/>
                            3- Gas or diesel heat generators with air blown or premixed modulating burner <br/>
                            4- Condensing gas heat generators <br/>
                            5- Gas or diesel hot air generators with blown or premixed air burner, on-off operator <br/>
                            6- Air-cooled gas hot air generators with sealed chamber with fan in type B or C combustion
                            circuit, on-off operation <br/>
                        </div>
                        <div style={{fontSize: "0.9em",backgroundColor:"#f9fddc"}} className="border p-3 mt-4">
                            1- Radiators <br/>
                            2- Radiators w ThermoStat. Valve <br/>
                            3- Fan coil units <br/>
                            4- Floor panels <br/>
                            5- Ceiling and wall panels <br/>
                            6- Other types
                        </div>
                        <div className="float-right mt-2"> <Button variant="success">Done</Button></div>
                    </Col>
                </Row>
            </Modal.Body>
            <Modal.Footer>

            </Modal.Footer>
        </Modal>
    );

}

export default AddProjectModal