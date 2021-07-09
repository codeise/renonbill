import {Col, Modal} from "react-bootstrap";
import Button from "react-bootstrap/Button";
import {fetch} from "./commonFunctions"
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import React, {useState} from "react";

function AddProjectModal(props) {
    const prefix = "AddProjectModal_"
    const [name, setName] = useState("");

    function onClickSave() {
        fetch('http://127.0.0.1:8000/api/projects/', "POST", {
            "name": name,
            "user_id": 6,
            "params": {
                "foo": "some foo2 text",
                "boo": "some boo2 text"
            }
        }, props.dispatch, prefix + "addProject").then(() => {props.handleSave()})
    }

    return (
        <Modal show={true} animation={false} onHide={props.handleClose}>
            <Modal.Header closeButton>
                <Modal.Title>Add new project</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form>
                    <Form.Group as={Row} controlId="formPlaintextEmail">
                        <Form.Label column sm="3" className="pr-0">
                            Project Name
                        </Form.Label>
                        <Col sm="9">
                            <Form.Control type="text" placeholder="Name"
                                          onChange={e => setName(e.target.value)} value={name}/>
                        </Col>
                    </Form.Group>
                </Form>
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={props.handleClose}>
                    Close
                </Button>
                <Button variant="primary" onClick={onClickSave}>
                    Save
                </Button>
            </Modal.Footer>
        </Modal>
    );

}

export default AddProjectModal