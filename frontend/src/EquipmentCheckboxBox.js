import React, {useEffect} from "react"
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import {Col} from "react-bootstrap";
import Button from "react-bootstrap/Button";
import {dispatchSetField} from "./commonFunctions";

function EquipmentCheckboxBox(props) {
    const prefix = props.prefix

    function getGroup(type, checkboxes) {
        return <Col sm={4}>
            {checkboxes ? checkboxes.map((checkbox, i) =>
                <Form.Check key={i}
                            name={checkbox.name}
                            id={checkbox.id}
                            label={checkbox.label}
                            checked={props.state[prefix + type][checkbox.name]}
                            onChange={e => dispatchSetField(props.dispatch,
                                prefix + type, checkbox.name, e.target.checked)}
                />
            ) : null}
            <Form.Check
                checkbox="test"
                id="test1"
                label="multi glazed - 1"
                checked={true}
                onChange={() => {}}
            />
        </Col>
    }

    return (
        <Form>
            <fieldset>
                <div className="font-size-95">
                    <Form.Group className="equipment-border">
                        <Row>
                            {getGroup("current", props.currentCheckbox)}
                            {getGroup("planned", props.plannedCheckbox)}
                            <Col sm={4} className="m-auto">
                                <Button className="equipment-modal-button rb-button rb-purple-button"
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