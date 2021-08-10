import {Col, Modal} from "react-bootstrap";
import Button from "react-bootstrap/Button";
import Row from "react-bootstrap/Row";
import React from "react";
import Form from "react-bootstrap/Form";
import ComboBox from "./ComboBox";
import {dispatchSetField} from "./commonFunctions";

function EquipmentEnvelopeModal(props) {
    const envelope_prefix = "Project_EquipmentSetup_envelope_";

    function getCheckboxGroup(type, checkboxes) {
        return checkboxes ? checkboxes.map((checkbox, i) => <div className="d-flex mt-4">
                <div className="label-width">{checkbox.value}</div>
                <div>
                    <Form.Check key={i}
                                name={checkbox.name}
                                id={checkbox.id}
                                checked={props.state[envelope_prefix + type][checkbox.name]}
                                onChange={e => dispatchSetField(props.dispatch,
                                    envelope_prefix + type, checkbox.name, e.target.checked)}
                    />
                </div>
            </div>
        ) : null
    }

    function getInputBox(type, alias, placeholder, l1, l2) {
        return <div className="d-flex" style={{marginTop: "18px"}}>
            <div className="mr-3">
                <div className="lambda">{l1}</div>
                <div className="small-text letter-next-lambda">{l2}</div>
            </div>
            <div className="envelope-input">
                <Form.Control size="sm" type="text" onChange={
                    e => dispatchSetField(props.dispatch, envelope_prefix + type, alias, e.target.value)
                }
                              value={props.state[envelope_prefix + type][alias] || ""}
                              placeholder={placeholder}/>
            </div>
        </div>
    }

    function getGroup(type, checkboxes) {
        return <Col sm={6} className="font-size-95">
            <Row className="pb-4 border envelope-margins">
                <Col sm={4} className="pl-4">
                    {getCheckboxGroup(type, checkboxes)}
                </Col>
                <Col sm={4}>
                    {getInputBox(type, "lw", "0.03", "λ", "w =")}
                    {getInputBox(type, "lr", "0.03", "λ", "R =")}
                    {getInputBox(type, "lf", "0.03", "λ", "F =")}
                </Col>
                <Col sm={4} className="">
                    {getInputBox(type, "sw", "0.1", "S", "w =")}
                    {getInputBox(type, "sr", "0.1", "S", "R =")}
                    {getInputBox(type, "sf", "0.1", "S", "F =")}
                </Col>
            </Row>
        </Col>
    }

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
                        <div style={{marginLeft: "15px"}}>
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
                    {getGroup("current", props.currentRadios)}
                    {getGroup("planned", props.plannedRadios)}
                </Row>
            </Modal.Body>
            <Modal.Footer>
                <div className="float-right mt-2"><Button className="rb-button rb-green-button">Done</Button></div>
            </Modal.Footer>
        </Modal>
    );

}

export default EquipmentEnvelopeModal