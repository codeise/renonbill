import {Col, Modal} from "react-bootstrap";
import Button from "react-bootstrap/Button";
import Row from "react-bootstrap/Row";
import Form from "react-bootstrap/Form";
import React from "react";
import ComboBox from "./ComboBox";
import {prefixUpdateAction} from "./actions";
import {dispatchSetField} from "./commonFunctions";

function EquipmentHeatingModal(props) {
    const heating_prefix = "Project_EquipmentSetup_heating_";

    function getGroup(type, radios) {
        return <Col sm={6} className="font-size-95 pl-4 mt-3">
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
                                                 checked={radio.value === props.state[heating_prefix + type].type}
                                                 onChange={e => {
                                                     dispatchSetField(props.dispatch, heating_prefix + type,
                                                         "type", e.target.value)
                                                 }}
                    />;
                    return !first_radio ? form_jsx : <div>
                        {form_jsx}
                        <ComboBox className="mb-3 modal-input" value={props.state[heating_prefix + type].burner}
                                  disabled={props.state[heating_prefix + type].type !== "burner"}
                                  onChange={e => dispatchSetField(props.dispatch, heating_prefix + type,
                                      "burner", e.target.value)}
                                  options={props.heating_types}/>
                    </div>
                }
            ) : null}

            <div style={{marginTop: "115px"}}>heat emission
                <ComboBox className="mt-1 modal-input" value={props.state[heating_prefix + type].emission}
                          onChange={e => dispatchSetField(props.dispatch, heating_prefix + type,
                              "emission", e.target.value)}
                          options={props.emitter_types}/>
            </div>
            <div className="mt-4 d-flex">

                <div className="mt-2">
                    <Form.Check type="checkbox" onChange={e => dispatchSetField(props.dispatch,
                        heating_prefix + type, "solar_enabled", e.target.checked)}
                                checked={props.state[heating_prefix + type].solar_enabled}/>
                </div>
                <div className="ml-2">solar heating<br/>(integration)</div>
                <div className="ml-4 mt-1 " style={{width: "50px"}}>
                    <Form.Control className="input-style" size="sm" type="text"
                                  onChange={e =>
                                      dispatchSetField(props.dispatch, heating_prefix + type,
                                          "solar_value", e.target.value)
                                  }
                                  value={props.state[heating_prefix + type].solar_value || ""}
                                  disabled={!props.state[heating_prefix + type].solar_enabled}
                                  placeholder="0...1"/>
                </div>
            </div>
        </Col>
    }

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
                            {getGroup("current", props.currentRadios)}
                            {getGroup("planned", props.plannedRadios)}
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