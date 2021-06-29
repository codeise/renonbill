import {Col, Modal} from "react-bootstrap";
import Button from "react-bootstrap/Button";
import AddProjectForm from "./AddProjectForm";
import Row from "react-bootstrap/Row";
import Form from "react-bootstrap/Form";
import React from "react";

function AddProjectModal(props) {
    return (
        <Modal dialogClassName="modal-90w" show={true} animation={false} onHide={props.handleClose}>
            <Modal.Header closeButton>
                <Modal.Title>Test</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Row>
                    <Col sm={2}>
                        <div className="center">current</div>
                        <div className="d-flex">
                            <div>burner</div>
                            <div><Form.Check
                                type="radio"
                                name="test"
                                id="test1"
                            /></div>
                        </div>
                        <div className="d-flex">
                            <div >pellet stove</div>
                            <div><Form.Check
                                type="radio"
                                name="test"
                                id="test1"
                            /></div>
                        </div>

                    </Col>
                    <Col sm={2}>
                        <div className="center">planned</div>
                    </Col>
                    <Col sm={6}>3 </Col>
                </Row>
            </Modal.Body>
            <Modal.Footer>

            </Modal.Footer>
        </Modal>
    );

}

export default AddProjectModal