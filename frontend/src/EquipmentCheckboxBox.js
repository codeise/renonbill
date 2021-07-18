import React from "react"
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import {Col} from "react-bootstrap";
import Button from "react-bootstrap/Button";

function EquipmentCheckboxBox(props) {
    return (
        <Form>
            <fieldset>
                <div className="">
                    <Form.Group className="equipment-border">
                        <Row>
                            <Col sm={4}>
                                {props.currentCheckbox ? props.currentCheckbox.map((checkbox, i) =>
                                    <Form.Check key={i}
                                                checkbox={checkbox.name}
                                                id={checkbox.id}
                                                label={checkbox.label}
                                                className="our-form-label"
                                    />
                                ) : null}
                                <div className="d-flex">
                                    <div style={{fontSize: "0.8em"}}>
                                        No
                                    </div>
                                    <div className="windows-num">4.9</div>
                                    <div className="our-form-label">multi glazed</div>
                                </div>

                            </Col>
                            <Col sm={4}>
                                {props.plannedCheckbox ? props.plannedCheckbox.map((checkbox, i) =>
                                    <Form.Check key={i}
                                                name={checkbox.name}
                                                id={checkbox.id}
                                                label={checkbox.label}
                                                className="our-form-label"
                                    />
                                ) : null}
                                <div className="d-flex">
                                    <div style={{fontSize: "0.8em"}}>
                                        No
                                    </div>
                                    <div className="windows-num">4.9</div>
                                    <div className="our-form-label">multi glazed</div>
                                </div>
                            </Col>
                            <Col sm={4} className="m-auto">
                                <Button className="equipment-modal-button rb-button"
                                        onClick={props.handleShow}>{props.button}</Button>
                            </Col>

                        </Row>
                    </Form.Group>
                </div>
            </fieldset>
        </Form>
    )
}

export default EquipmentCheckboxBox