import React from "react";
import {Modal, Tab, Tabs} from "react-bootstrap";
import Button from "react-bootstrap/Button";
import {getPropsAreEqualFunction} from "./commonFunctions";
import DataTable from "react-data-table-component";
import {conditionalRowStyles, project_styles} from "./common_styles";
import {Col} from "antd";
import Card from "react-bootstrap/Card";

const BusinessPlanOutputModal = React.memo(function (props) {

    return (
        <Modal show={true} animation={false} dialogClassName="output-modal-w" onHide={props.handleClose}
               id="bpOutputModal">
            <Modal.Header className="rb-modal-header">
                <Modal.Title className="rb-modal-header-title">Outputs</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Tabs defaultActiveKey="profile"
                      id="uncontrolled-tab-example"
                      className="border-bottom mb-3 ml-0 mr-0"
                      activeKey={0}>
                    <Tab eventKey={0} title="simplified">
                        <Col sm="12" className="mt-2">
                            <div className="mb-2">Results</div>
                            <Card>
                                <DataTable columns={props.resultsColumn}
                                           data={props.resultsData}
                                           customStyles={project_styles}
                                           noHeader={true}
                                           conditionalRowStyles={conditionalRowStyles}
                                           className="sliderTable"/>

                            </Card>
                        </Col>
                        <Col sm="12" className="mt-2">
                            <div className="mb-2">Onbill Components</div>
                            <Card>
                                <DataTable columns={props.onbillColumn}
                                           data={props.onbillData}
                                           customStyles={project_styles}
                                           noHeader={true}
                                           conditionalRowStyles={conditionalRowStyles}
                                           className="sliderTable"/>

                            </Card>
                        </Col>
                        <Col sm="12" className="mt-2">
                            <div className="mb-2">Energy savings generated each year (kWh/year)</div>
                            <Card>
                                <DataTable columns={props.energySavingsColumn}
                                           data={props.energySavingsGeneratedData}
                                           customStyles={project_styles}
                                           noHeader={true}
                                           conditionalRowStyles={conditionalRowStyles}
                                           className="sliderTable"/>
                            </Card>
                        </Col>
                        <Col sm="12" className="mt-2">
                            <div className="mb-2">Number of energy efficiency renovations</div>
                            <Card>
                                <DataTable columns={props.renovationsColumn}
                                           data={props.renovationsData}
                                           customStyles={project_styles}
                                           noHeader={true}
                                           conditionalRowStyles={conditionalRowStyles}
                                           className="sliderTable"/>
                            </Card>
                        </Col>
                        <Col sm="12" className="mt-2">
                            <div className="mb-2">Investments</div>
                            <Card>
                                <DataTable columns={props.investmentsColumn}
                                           data={props.investmentsData}
                                           customStyles={project_styles}
                                           noHeader={true}
                                           conditionalRowStyles={conditionalRowStyles}
                                           className="sliderTable"/>
                            </Card>
                        </Col>
                        <Col sm="12" className="mt-2">
                            <div className="mb-2">Operational Costs</div>
                            <Card>
                                <DataTable columns={props.operationalCostsTableColumn}
                                           data={props.operationalCostsData}
                                           customStyles={project_styles}
                                           noHeader={true}
                                           conditionalRowStyles={conditionalRowStyles}
                                           className="sliderTable"/>
                            </Card>
                        </Col>
                        <Col sm="12" className="mt-2">
                            <div className="mb-2">Revenues</div>
                            <Card>
                                <DataTable columns={props.revenuesColumn}
                                           data={props.revenuesData}
                                           customStyles={project_styles}
                                           noHeader={true}
                                           conditionalRowStyles={conditionalRowStyles}
                                           className="sliderTable"/>
                            </Card>
                        </Col>
                        <Col sm="12" className="mt-2">
                            <div className="mb-2">Cash Values</div>
                            <Card>
                                <DataTable columns={props.cashValuesColumn}
                                           data={props.cashValuesData}
                                           customStyles={project_styles}
                                           noHeader={true}
                                           conditionalRowStyles={conditionalRowStyles}
                                           className="sliderTable"/>
                            </Card>
                        </Col>
                        <Col sm="12" className="mt-2">
                            <div className="mb-2">Energy Savings Generated</div>
                            <Card>
                                <DataTable columns={props.eneSavingsGenColumn}
                                           data={props.eneSavingsGenData}
                                           customStyles={project_styles}
                                           noHeader={true}
                                           conditionalRowStyles={conditionalRowStyles}
                                           className="sliderTable"/>
                            </Card>
                        </Col>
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

}, getPropsAreEqualFunction(() => {
}, () => null))

export default BusinessPlanOutputModal