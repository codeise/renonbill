import React from "react"
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import {Col} from "react-bootstrap";
import Button from "react-bootstrap/Button";

function EquipmentRadiosBox(props) {
    return (
        <Form>
            <fieldset>
                <div className="">
                    <Form.Group as={Row} className="ml-2">
                        <Col sm={3} className="small-text">
                            {props.currentRadios ? props.currentRadios.map((radio, i) =>
                                <Row key={i} className="small-padding"> {radio.label}</Row>
                            ) : null}

                        </Col>
                        <Col sm={3}>
                            {props.currentRadios ? props.currentRadios.map((radio, i) =>
                                <Form.Check key={i}
                                            type="radio"
                                            name={radio.name}
                                            id={radio.id}
                                />
                            ) : null}

                        </Col>
                        <Col sm={3}>
                            {props.plannedRadios ? props.plannedRadios.map((radio, i) =>
                                <Form.Check key={i}
                                            type="radio"
                                            name={radio.name}
                                            id={radio.id}
                                />
                            ) : null}
                        </Col>
                        <Col sm={3}>
                            <Button variant="warning" className="equipment-modal-button" onClick={props.handleShow}>{props.button}</Button>
                        </Col>
                    </Form.Group>
                </div>
            </fieldset>
        </Form>
    )
}

export default EquipmentRadiosBox