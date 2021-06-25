import React, {useState} from "react"
import {Modal} from "react-bootstrap";
import Button from "react-bootstrap/Button";
import AddProjectForm from "./AddProjectForm";

function AddProjectModal(props) {
    return (
        <Modal show={true} onHide={props.handleClose}>
            <Modal.Header closeButton>
                <Modal.Title>Add new project</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <AddProjectForm/>
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={props.handleClose}>
                    Close
                </Button>
                <Button variant="primary" onClick={props.handleClose}>
                    Save
                </Button>
            </Modal.Footer>
        </Modal>
    );

}

export default AddProjectModal