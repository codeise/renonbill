import React from "react";
import {Col, Modal} from "react-bootstrap";
import Form from "react-bootstrap/Form";
import ComboBox from "./ComboBox";
import Row from "react-bootstrap/Row";
import Button from "react-bootstrap/Button";
import {dispatchSetField} from "./commonFunctions";

function EquipmentDHWModal(props) {
    const dhw_prefix = "Project_EquipmentSetup_dhw_";

    function getGroup(type, radios) {
        return <Col sm={6} className="font-size-95 ">
            <div className="border p-3 pl-5 pr-2">
                {radios ? radios.map((radio, i) => {
                        let className = "";
                        let first_radio = i === 0;
                        if (first_radio) {
                            className = "mt-4";
                        } else if (i === radios.length - 1) {
                            className = "mt-2";
                        }
                        const form_jsx = <Form.Check key={i}
                                                     type="radio"
                                                     name={radio.name}
                                                     id={radio.id}
                                                     label={radio.label}
                                                     value={radio.value}
                                                     className={className}
                                                     checked={radio.value === props.state[dhw_prefix + type].type}
                                                     onChange={e => {
                                                         dispatchSetField(props.dispatch, dhw_prefix + type,
                                                             "type", e.target.value)
                                                     }}
                        />;
                        return radio.value !== "gas burner" ? form_jsx : <div>
                            {form_jsx}
                            <ComboBox className="mb-3 modal-input" value={props.state[dhw_prefix + type].gas_burner}
                                      disabled={props.state[dhw_prefix + type].type !== "gas burner"}
                                      onChange={e => dispatchSetField(props.dispatch, dhw_prefix + type,
                                          "gas_burner", e.target.value)}
                                      options={props.dhw_types}/>
                        </div>
                    }
                ) : null}
                <div className="mt-2 d-flex">
                    <div className="mt-2"><Form.Check type="checkbox" onChange={e => dispatchSetField(props.dispatch,
                        dhw_prefix + type, "solar_enabled", e.target.checked)}
                                                      checked={props.state[dhw_prefix + type].solar_enabled}/></div>
                    <div className="ml-2">solar heating<br/>(integration)</div>
                    <div className="ml-4 mt-1" style={{width: "50px"}}>
                        <Form.Control className="input-style" size="sm" type="text"
                                      onChange={e =>
                                          dispatchSetField(props.dispatch, dhw_prefix + type,
                                              "solar_value", e.target.value)
                                      }
                                      value={props.state[dhw_prefix + type].solar_value || ""}
                                      disabled={!props.state[dhw_prefix + type].solar_enabled}
                                      placeholder="0...1"/>
                    </div>
                </div>
            </div>
        </Col>
    }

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

export default EquipmentDHWModal