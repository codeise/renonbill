import React, {useEffect} from "react"
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import {Col} from "react-bootstrap";
import Button from "react-bootstrap/Button";

function EquipmentCheckboxBox(props) {

    /*const style = {
        base: {  color: "#ea1111"},
    };*/
    useEffect(() => {
        console.log(props.prefix + "_current : " + props.state[props.prefix+"current"])
        console.log(props.prefix + "_planned : "+ props.state[props.prefix]+"panned")

    },[props.state[props.prefix]])
    return (
        <Form>
            <fieldset>
                <div className="font-size-95">
                    <Form.Group className="equipment-border">
                        <Row>
                            <Col sm={4}>
                                {props.currentCheckbox ? props.currentCheckbox.map((checkbox, i) =>
                                    <Form.Check key={i}
                                                checkbox={checkbox.name}
                                                id={checkbox.id}
                                                label={checkbox.label}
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
                            <Col sm={4}>
                                {props.plannedCheckbox ? props.plannedCheckbox.map((checkbox, i) =>
                                    <Form.Check key={i}
                                                name={checkbox.name}
                                                id={checkbox.id}
                                                label={checkbox.label}
                                                value={}
                                                checked={"on" === props.state[[props.prefix+"planned"]][checkbox.name]}
                                                onChange={e => {console.log(checkbox.name);console.log(e.target.value);props.dispatchSetField(props.prefix+"planned",checkbox.name, e.target.value)}}
                                    />
                                ) : null}
                                <Form.Check
                                    checkbox="test"
                                    id="test1"
                                    label="multi glazed - 4.9"
                                />
                            </Col>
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