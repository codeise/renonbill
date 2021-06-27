import React from "react"
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import {Col} from "react-bootstrap";
import Button from "react-bootstrap/Button";

function EquipmentBox(props) {
    return (
        <Form>
            <fieldset>
                <Row className="ml-2 mb-3">
                    <Col sm={2}><Row></Row></Col>
                    <Col sm={3} className="pl-5 center">Current</Col>
                    <Col sm={3} className="center">Planned</Col>
                    <Col sm={4} className="center">Extended Setup</Col>

                </Row>
                <Form.Group as={Row} className="ml-2">
                    <Col sm={2}>
                        <Row> burner</Row>
                        <Row>
                            pellet stove
                        </Row>
                        <Row> heat pump (splitter)</Row>
                    </Col>
                    <Col sm={3} className="pl-5 center">
                        {props.currentRadios ? props.currentRadios.map((radio, i) =>
                            <Form.Check key={i}
                                type="radio"
                                name={radio.name}
                                id={radio.id}
                            />
                        ) : null}

                    </Col>
                    <Col sm={3} className="center">
                        {props.plannedRadios ? props.plannedRadios.map((radio, i) =>
                            <Form.Check key={i}
                                        type="radio"
                                        name={radio.name}
                                        id={radio.id}
                            />
                        ) : null}
                    </Col>
                    <Col sm={4}>
                        <Button variant="warning" className="rotate-vertically vertical-button ml-4">Button</Button>
                    </Col>
                </Form.Group>
            </fieldset>
        </Form>
    )
}

export default EquipmentBox