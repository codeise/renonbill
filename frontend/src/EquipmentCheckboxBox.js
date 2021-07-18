import React from "react"
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import {Col} from "react-bootstrap";
import Button from "react-bootstrap/Button";

function EquipmentCheckboxBox(props) {

    /*const style = {
        base: {  color: "#ea1111"},
    };*/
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
                                <Form.Check
                                    checkbox="test"
                                    id="test1"
                                    label="multi glazed - 1"
                                    className="our-form-label"
                                    checked
                                />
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
                                <Form.Check
                                    checkbox="test"
                                    id="test1"
                                    label="multi glazed - 4.9"
                                    className="our-form-label"
                                />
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