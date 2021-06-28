import React from "react"
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import {Col} from "react-bootstrap";
import Button from "react-bootstrap/Button";

function EquipmentCheckboxBox(props) {
    return (
        <Form>
            <fieldset>
                <Form.Group as={Row} className="ml-2">
                    <Col sm={3}>
                        {props.currentCheckbox ? props.currentCheckbox.map((checkbox, i) =>
                            <Row key={i}> {checkbox.label}</Row>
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
                        <Button variant="warning" className="rotate-vertically vertical-button ml-4">Button</Button>
                    </Col>
                </Form.Group>
            </fieldset>
        </Form>
    )
}

export default EquipmentCheckboxBox