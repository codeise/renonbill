import {Col, Modal} from "react-bootstrap";
import Button from "react-bootstrap/Button";
import {fetch} from "./commonFunctions"
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import React, {useState} from "react";

function AddProjectModal(props) {
    const [name, setName] = useState("");

    function onSubmit(e) {
        e.preventDefault()
        fetch('http://127.0.0.1:8000/api/projects/', "POST", {
            "name": name,
            "user_id": localStorage.getItem("user_id"),
            "params": {
                "loan_rate": 5,
                "loan_check": true,
                "return_time": 0,
                "unit_option": "optionkwh",
                "loan_amount_%": 85,
                "incentives_check": true,
                "loan_refund_years": 20,
                "incentives_amount_%": 60,
                "incentives_refund_years": 15
            }
        }).then(() => {
            props.handleSave()
        })
    }

    return (
        <Modal show={true} animation={false} onHide={props.handleClose}>
            <Modal.Header closeButton>
                <Modal.Title>Add new project</Modal.Title>
            </Modal.Header>
            <Form onSubmit={onSubmit}>
                <Modal.Body>
                    <Form.Group as={Row} controlId="formPlaintextEmail">
                        <Form.Label column sm="3" className="pr-0">
                            Project Name
                        </Form.Label>
                        <Col sm="9">
                            <Form.Control type="text" placeholder="Name"
                                          onChange={e => setName(e.target.value)} value={name}/>
                        </Col>
                    </Form.Group>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={props.handleClose}>
                        Close
                    </Button>
                    <Button type="submit" variant="primary">
                        Save
                    </Button>
                </Modal.Footer>
            </Form>
        </Modal>
    );

}

export default AddProjectModal