import React from "react";
import {Modal, Tab, Tabs} from "react-bootstrap";
import Button from "react-bootstrap/Button";
import {getPropsAreEqualFunction} from "./commonFunctions";

const BusinessPlanOutputModal = React.memo(function (props) {

    return (
        <Modal show={true} animation={false} size="lg" dialogClassName="modal-80w" onHide={props.handleClose} id="bpOutputModal">
            <Modal.Header className="rb-modal-header">
                <Modal.Title className="rb-modal-header-title">Outputs</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Tabs defaultActiveKey="profile"
                      id="uncontrolled-tab-example"
                      className="border-bottom mb-3 ml-0 mr-0"
                      activeKey={0}>
                    <Tab eventKey={0} title="simplified">
                        <div className="group-border pl-4 pt-4">
                            <div className="d-flex">
                            </div>
                        </div>
                    </Tab>
                </Tabs>
            </Modal.Body>
            <Modal.Footer>
                <div className="float-right mt-2">
                    <Button className="rb-button rb-red-button mr-2"
                            onClick={props.handleClose}>Cancel</Button>
                </div>
            </Modal.Footer>
        </Modal>
    );

}, getPropsAreEqualFunction())

export default BusinessPlanOutputModal