import React, {useState} from "react";
import {Col, Modal} from "react-bootstrap";
import Button from "react-bootstrap/Button";
import DataTable from "react-data-table-component";
import Card from "react-bootstrap/Card";

function CommercialRatingManagerModal(props) {
    return (
        <Modal show={true} animation={false} size="lg" onHide={props.handleClose} dialogClassName="modal-80w">
            <Modal.Header closeButton className="rb-modal-header">
                <Modal.Title className="rb-modal-header-title">Commercial Rating</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Card style={{height: "max-content"}}>
                    <DataTable
                        data={props.data}
                        columns={props.columns}
                        customStyles={props.styles}
                        noHeader={true}
                        conditionalRowStyles={props.conditionalRowStyles}
                    />
                </Card>
            </Modal.Body>
            <Modal.Footer>
                <div className="float-right mt-2">
                    <Button className="rb-button rb-purple-button mr-2"
                    >Save</Button>
                    <Button className="rb-button rb-green-button"
                    >Done</Button>
                </div>
            </Modal.Footer>
        </Modal>
    );

}

export default CommercialRatingManagerModal