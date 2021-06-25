import React from "react"
import Row from "react-bootstrap/Row";
import Form from "react-bootstrap/Form";
import {Col} from "react-bootstrap";


function AddProjectForm() {
    return (
        <Form>
            <Form.Group as={Row} controlId="formPlaintextEmail">
                <Form.Label column sm="3" className="pr-0">
                    Project Name
                </Form.Label>
                <Col sm="9">
                    <Form.Control type="text" placeholder="Name"/>
                </Col>
            </Form.Group>
        </Form>
    )
}

export default AddProjectForm