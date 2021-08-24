import {Col, Modal} from "react-bootstrap";
import Button from "react-bootstrap/Button";
import Row from "react-bootstrap/Row";
import React from "react";
import Form from "react-bootstrap/Form";
import {dispatchSetField} from "./commonFunctions";
import {keyValueUpdateAction} from "./actions";

function EquipmentEnvelopeModal(props) {
    const envelope_prefix = "Project_EquipmentSetup_envelope_";
    const check_values = [
        props.state[envelope_prefix + "current"].wall_insulation_check,
        props.state[envelope_prefix + "current"].roof_insulation_check,
        props.state[envelope_prefix + "current"].floor_insulation_check,
        props.state[envelope_prefix + "planned"].wall_insulation_check,
        props.state[envelope_prefix + "planned"].roof_insulation_check,
        props.state[envelope_prefix + "planned"].floor_insulation_check,
    ]

    const isDefault = props.state[envelope_prefix + "default"] || !check_values.reduce((a, v) => a || v)

    function getCheckboxGroup(type, checkboxes) {
        return checkboxes ? checkboxes.map((checkbox, i) => <div key={i} className="d-flex" style={{ marginTop: "1.65rem"}}>
                <div className="label-width"><label htmlFor={checkbox.id}>{checkbox.label}</label></div>
                <div>
                    <Form.Check
                        key={checkbox.id}
                        id={checkbox.id}
                        value={checkbox.value}
                        checked={props.state[envelope_prefix + type][checkbox.value] && !isDefault}
                        onChange={e => dispatchSetField(props.dispatch,
                            envelope_prefix + type, checkbox.value, e.target.checked)}
                    />
                </div>
            </div>
        ) : null
    }

    function getInputBox(type, alias, placeholder, l1, l2, disabled) {
        return <div className="d-flex" style={{marginTop: "23px"}}>
            <div className="mr-3">
                <div className="envelope-big-symbol">{l1}</div>
                <div className="small-text letter-next-symbol">{l2}</div>
            </div>
            <div className="envelope-input">
                <Form.Control size="sm" type="text" onChange={
                    e => dispatchSetField(props.dispatch, envelope_prefix + type, alias, e.target.value)
                }
                              value={props.state[envelope_prefix + type][alias] || ""}
                              disabled={disabled || isDefault}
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
                    {getInputBox(type, "wall_envelope_thermal_conductivity", "0.03", "λ", "w =", !props.state[envelope_prefix + type]["wall_insulation_check"])}
                    {getInputBox(type, "roof_envelope_thermal_conductivity", "0.03", "λ", "R =", !props.state[envelope_prefix + type]["roof_insulation_check"])}
                    {getInputBox(type, "floor_envelope_thermal_conductivity", "0.03", "λ", "F =", !props.state[envelope_prefix + type]["floor_insulation_check"])}
                </Col>
                <Col sm={4} className="">
                    {getInputBox(type, "wall_thickness", "0.1", "S", "w =", !props.state[envelope_prefix + type]["wall_insulation_check"])}
                    {getInputBox(type, "roof_thickness", "0.1", "S", "R =", !props.state[envelope_prefix + type]["roof_insulation_check"])}
                    {getInputBox(type, "floor_thickness", "0.1", "S", "F =", !props.state[envelope_prefix + type]["floor_insulation_check"])}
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
                                id={"windowFlagCheck"}
                                label={"default"}
                                checked={isDefault}
                                onChange={e => props.dispatch(keyValueUpdateAction(envelope_prefix + "default", e.target.checked))}
                            />
                        </div>
                        <div className="center font-weight-bold" style={{marginLeft: "135px"}}>Planned</div>
                    </Col>
                </Row>
                <Row>
                    {getGroup("current", props.currentRadios)}
                    {getGroup("planned", props.plannedRadios)}
                </Row>
                <Row className="mt-3">
                    <Col sm={6} className="font-size-95">
                        <Row className="pb-4 border envelope-margins">
                            <Col sm={6} className="pl-4">
                                <div key="" className="d-flex" style={{marginTop: "18px"}}>
                                    <div className="mr-3">
                                        <div className="envelope-big-symbol">U</div>
                                        <div className="small-text letter-next-symbol">win = </div>
                                    </div>
                                    <div className="envelope-input">
                                        <Form.Control size="sm" type="text"
                                                      value="4.9"
                                                      disabled=""
                                                      placeholder=""/>

                                    </div>
                                    <div className="mt-2 small-text-13 important-text" style={{marginLeft: "7.5px"}}> single glazed
                                    </div>
                                </div>
                            </Col>
                            <Col sm={6} className="pl-3">
                                <div key="" className="d-flex" style={{marginTop: "18px",marginLeft:"12px"}}>
                                    <div className="mr-3 d-flex">
                                        <div className="envelope-big-symbol">S</div>
                                        <div className="small-text s-small-text ">w </div>
                                        <div className="ml-2 mr-2">/</div>
                                        <div className="envelope-big-symbol">S</div>
                                        <div className="small-text s-small-text">floor</div>
                                    </div>
                                    <div className="envelope-input">
                                        <Form.Control size="sm" type="text"
                                                      value="0.08"
                                                      disabled=""
                                                      placeholder=""/>

                                    </div>
                                </div>
                            </Col>
                        </Row>
                    </Col>
                    <Col sm={6} className="font-size-95">
                        <Row className="pb-4 border envelope-margins">
                            <Col sm={6} className="pl-4">
                                <div key="" className="d-flex" style={{marginTop: "18px"}}>
                                    <div className="mr-3">
                                        <div className="envelope-big-symbol">U</div>
                                        <div className="small-text letter-next-symbol">win = </div>
                                    </div>
                                    <div className="envelope-input">
                                        <Form.Control size="sm" type="text"
                                                      value="3.6"
                                                      disabled=""
                                                      placeholder=""/>

                                    </div>
                                    <div className="mt-2 small-text-13 important-text" style={{marginLeft: "7.5px"}}> multi glazed
                                    </div>
                                </div>
                            </Col>
                            <Col sm={6} className="pl-4">
                                <div key="" className="d-flex" style={{marginTop: "18px",marginLeft:"12px"}}>
                                    <div className="mr-3 d-flex">
                                        <div className="envelope-big-symbol">S</div>
                                        <div className="small-text s-small-text ">w </div>
                                        <div className="ml-2 mr-2">/</div>
                                        <div className="envelope-big-symbol">S</div>
                                        <div className="small-text s-small-text">floor</div>
                                    </div>
                                    <div className="envelope-input">
                                        <Form.Control size="sm" type="text"
                                                      value="0.1"
                                                      disabled=""
                                                      placeholder=""/>

                                    </div>
                                </div>
                            </Col>
                        </Row>
                    </Col>
                </Row>
            </Modal.Body>
            <Modal.Footer>
                <div className="float-right mt-2"><Button onClick={props.handleClose}
                                                          className="rb-button rb-green-button">Done</Button></div>
            </Modal.Footer>
        </Modal>
    );

}

export default EquipmentEnvelopeModal