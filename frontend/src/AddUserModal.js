import {Modal} from "react-bootstrap";
import React, {useState} from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Container from "react-bootstrap/Container";

function AddUserModal(props) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    return (
        <Modal show={true} onHide={props.handleClose}>
            <Modal.Header closeButton>
                <Modal.Title>Add user</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Container className="p-3">
                    <Form>
                        <Form.Group controlId="formPlaintextEmail">
                            <Form.Label>
                                Name
                            </Form.Label>
                            <Form.Control type="text" placeholder="Name"
                                          onChange={e => setName(e.target.value)} value={name}/>
                        </Form.Group>
                        <Form.Group controlId="exampleForm.ControlInput1">
                            <Form.Label>Email address</Form.Label>
                            <Form.Control type="email" placeholder="name@example.com"
                                          onChange={e => setEmail(e.target.value)} value={email}/>
                        </Form.Group>
                        <Form.Group controlId="formPlaintextPassword">
                            <Form.Label>
                                Password
                            </Form.Label>
                            <Form.Control type="password" placeholder="Password"
                                          onChange={e => setPassword(e.target.value)} value={password}/>
                        </Form.Group>
                    </Form>
                </Container>
            </Modal.Body>
            <Modal.Footer>
                <Button variant="success" onClick={props.handleClose}>
                    Create
                </Button>
            </Modal.Footer>
        </Modal>
    );

}

export default AddUserModal