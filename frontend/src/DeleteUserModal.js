import {Modal} from "react-bootstrap";
import React from "react";
import Button from "react-bootstrap/Button";

function DeleteUserModal(props) {
    return (
        <Modal show={true} onHide={props.handleClose}>
            <Modal.Header closeButton>
                <Modal.Title>Delete <b>User1</b> account</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <div className="alert alert-danger">
                    Are you sure you want to delete this account?
                </div>
            </Modal.Body>
            <Modal.Footer>
                <Button variant="default" className="outline-close" onClick={props.handleClose}>
                    Close
                </Button>
                <Button variant="danger" onClick={props.handleClose}>
                    Delete
                </Button>
            </Modal.Footer>
        </Modal>
    );

}

export default DeleteUserModal