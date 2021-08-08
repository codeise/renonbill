import React, {useEffect} from "react"
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import {Col} from "react-bootstrap";
import Button from "react-bootstrap/Button";
import {dispatchSetField} from "./commonFunctions";

function EquipmentHeating(props) {
    const prefix = props.prefix + "EquipmentHeating_";
    const current = props.state[prefix + "current"]
    const planned = props.state[prefix + "planned"]

    return (
        <Form className="font-size-95">
            <fieldset>
                <Form.Group className="equipment-border mb-3">
                    <Row>
                        <Col sm={4}>
                            {props.currentRadios ? props.currentRadios.map((radio, i) =>
                                <Form.Check key={i}
                                            type="radio"
                                            name={radio.name}
                                            id={radio.id}
                                            label={radio.label}
                                            value={radio.value}
                                            checked={radio.value === current.type}
                                            onChange={e => {
                                                dispatchSetField(props.dispatch, prefix + "current",
                                                    "type", e.target.value)
                                            }}

                                />
                            ) : null}

                        </Col>
                        <Col sm={4}>
                            {props.plannedRadios ? props.plannedRadios.map((radio, i) =>
                                <Form.Check key={i}
                                            type="radio"
                                            name={radio.name}
                                            id={radio.id}
                                            label={radio.label}
                                            value={radio.value}
                                            checked={radio.value === planned.type}
                                            onChange={e => {
                                                dispatchSetField(props.dispatch, prefix + "planned",
                                                    "type", e.target.value)
                                            }}
                                />
                            ) : null}
                        </Col>
                        <Col sm={4} className="m-auto">
                            <Button className="equipment-modal-button rb-button rb-purple-button"
                                    onClick={props.handleShow}>{props.button}</Button>
                        </Col>
                    </Row>
                </Form.Group>
            </fieldset>
        </Form>
    )
}

export default EquipmentHeating