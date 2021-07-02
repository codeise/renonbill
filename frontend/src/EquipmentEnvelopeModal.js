import {Col, Modal} from "react-bootstrap";
import Button from "react-bootstrap/Button";
import Row from "react-bootstrap/Row";
import React from "react";
import Form from "react-bootstrap/Form";
import ComboBox from "./ComboBox";

function EquipmentEnvelopeModal(props) {
    return (
        <Modal dialogClassName="modal-90w" show={true} animation={false} onHide={props.handleClose}>
            <Modal.Header closeButton>
                <Modal.Title>Envelope properties</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Row className="mb-3">
                    <Col sm={3}>
                        <div className="center font-weight-bold" style={{marginLeft: "85px"}}>current</div>
                    </Col>
                    <Col sm={3}>
                        <div className="center font-weight-bold" style={{marginLeft: "85px"}}>planned</div>
                    </Col>
                </Row>
                <Row>
                    <Col sm={3} className="pl-4">
                        <div className="d-flex mt-4">
                            <div className="label-width">Walls</div>
                            <div> <Form.Check
                                checkbox="test"
                                id="test1"
                            /></div>
                        </div>
                        <div className="d-flex mt-4">
                            <div className="label-width">Roof</div>
                            <div> <Form.Check
                                checkbox="test"
                                id="test1"
                            /></div>
                        </div>
                    </Col>
                </Row>
            </Modal.Body>
            <Modal.Footer>
                <div className="float-right mt-2"> <Button variant="success">Done</Button></div>
            </Modal.Footer>
        </Modal>
    );

}

export default EquipmentEnvelopeModal