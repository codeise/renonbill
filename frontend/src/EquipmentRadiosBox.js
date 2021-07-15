import React from "react"
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import {Col} from "react-bootstrap";
import Button from "react-bootstrap/Button";

function EquipmentRadiosBox(props) {
    return (
        <Form>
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
                                            className="our-form-label"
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
                                            className="our-form-label"
                                />
                            ) : null}
                        </Col>
                        <Col sm={4} className="m-auto">
                            <Button className="equipment-modal-button rb-button "
                                    onClick={props.handleShow}>{props.button}</Button>
                        </Col>
                    </Row>
                </Form.Group>
            </fieldset>
        </Form>
    )
}

export default EquipmentRadiosBox