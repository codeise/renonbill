import React from "react"
import Card from "react-bootstrap/Card";
import ToggleButtonGroup from "./ToggleButtonGroup";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import {Col} from "react-bootstrap";

function EquipmentSetup() {
    return (
        <Card style={{width: '35rem'}}>
            <Card.Header>
                Equipment Setup
            </Card.Header>
            <Card.Body>
                <Form>
                    <fieldset>
                        <Form.Group as={Row}>

                            <Col sm={2}>
                                <Row> burner</Row>
                                <Row>
                                    pellet stove
                                </Row>
                                <Row> heat pump (splitter)</Row>
                            </Col>
                            <Col sm={10}>
                                {/* <div>burner</div>*/}
                                <Form.Check
                                    type="radio"
                                    name="formHorizontalRadios"
                                    id="formHorizontalRadios1"
                                />


                                {/* <div>pellet stove</div>*/}
                                <Form.Check
                                    type="radio"
                                    name="formHorizontalRadios"
                                    id="formHorizontalRadios2"
                                />

                                {/*  <div>heat pump</div>*/}
                                {/*<div style={{position:"absolute",marginTop:"15px"}}>(splitter)</div>*/}
                                <Form.Check
                                    type="radio"
                                    name="formHorizontalRadios"
                                    id="formHorizontalRadios3"
                                />
                            </Col>
                        </Form.Group>
                    </fieldset>
                </Form>

            </Card.Body>
        </Card>)
}

export default EquipmentSetup