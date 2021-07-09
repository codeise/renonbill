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
                <Form.Group as={Row} className="ml-2 mt-2">
                    <Col sm={3} className="small-text">
                        {props.currentCheckbox ? props.currentCheckbox.map((checkbox, i) =>
                            <Row key={i} className="small-padding"> {checkbox.label}</Row>
                        ) : null}

                    </Col>
                    <Col sm={3} >
                        {props.currentCheckbox ? props.currentCheckbox.map((checkbox, i) =>
                            <Form.Check key={i}
                                        checkbox={checkbox.name}
                                        id={checkbox.id}
                            />
                        ) : null}

                    </Col>
                    <Col sm={3}>
                        {props.plannedCheckbox ? props.plannedCheckbox.map((checkbox, i) =>
                            <Form.Check key={i}
                                        name={checkbox.name}
                                        id={checkbox.id}
                            />
                        ) : null}
                    </Col>
                    <Col sm={3}>
                        <Button variant="warning" className="equipment-envelope-modal-button" onClick={props.handleShow}>{props.button}</Button>
                    </Col>
                </Form.Group>
                </div>
            </fieldset>
        </Form>
    )
}

export default EquipmentCheckboxBox