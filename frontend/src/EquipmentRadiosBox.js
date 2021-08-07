import React, {useEffect} from "react"
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import {Col} from "react-bootstrap";
import Button from "react-bootstrap/Button";

function EquipmentRadiosBox(props) {
    useEffect(() => {
        console.log(props.prefix + "current : " + props.state[props.prefix].current)
        console.log(props.prefix + "planned : "+ props.state[props.prefix].planned)

    },[props.state[props.prefix]])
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
                                            checked={radio.value===props.state[props.prefix].current}
                                            onChange={e => {props.dispatchSetField(props.prefix,"current", e.target.value)}}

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
                                            checked={radio.value===props.state[props.prefix].planned}
                                            onChange={e => {props.dispatchSetField(props.prefix,"planned", e.target.value)}}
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

export default EquipmentRadiosBox