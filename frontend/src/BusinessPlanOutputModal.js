import React from "react";
import {Modal, Tab, Tabs} from "react-bootstrap";
import Button from "react-bootstrap/Button";
import {getPropsAreEqualFunction} from "./commonFunctions";
import DataTable from "react-data-table-component";
import {conditionalRowStyles, project_styles} from "./common_styles";
import {Col} from "antd";
import Card from "react-bootstrap/Card";
import {Bar, ComposedChart, CartesianGrid, Line, ReferenceLine, Tooltip, XAxis, YAxis, Scatter, Legend} from "recharts";


const BusinessPlanOutputModal = React.memo(function (props) {
    let max_year = 0;
    (props.graphValues ?? []).forEach(v => {
        if (Object.keys(v).length > max_year){
            max_year = Object.keys(v).length
        }
    })
    let graph_values = Array.from({ length: max_year } , (element, index) => (
        {"investments": 0, "operational_costs": 0, "revenues": 0, "profits": 0, "cash_position": 0, "year": index + 1}));
    const graph_keys = ["investments", "operational_costs", "revenues", "profits", "cash_position"];
    (props.graphValues ?? []).forEach(function(arr, i) {
        Object.keys(arr).forEach(function(key, index) {
            graph_values[index][graph_keys[i]] = arr[key]
        })
    })
    console.log("graph_values", graph_values)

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
                            <div className="mb-2">Total Energy Savings</div>
                            <Card>
                                <DataTable columns={props.eneSavingsGenColumn}
                                           data={props.eneSavingsGenData}
                                           customStyles={project_styles}
                                           noHeader={true}
                                           conditionalRowStyles={conditionalRowStyles}
                                           className="sliderTable"/>
                            </Card>
                        </Col>
                       <Col sm="12" className="mt-5">
                           <div className="mb-3" align="center">
                               <Card>
                                   <ComposedChart width={900} height={360} data={graph_values}>
                                       <CartesianGrid strokeDasharray="3 3"
                                                      vertical={false}
                                                      horizontal={false}
                                       />
                                       <XAxis dataKey="year" domain={[0, 'dataMax']}/>
                                       <YAxis type="number" width={75} domain={['dataMin', 'dataMax']}/>
                                       <ReferenceLine y={0} stroke="#000"/>
                                       <Tooltip cursor={{strokeDasharray: '3 3'}}/>
                                       <Legend />
                                       <Bar dataKey="investments" fill="#373C78" barSize={25} />
                                       <Bar dataKey="operational_costs" fill="#96C3B3" barSize={25}/>
                                       <Bar dataKey="revenues" fill="#FAAF14" barSize={25}/>
                                       <Scatter dataKey="profits" line={{stroke: "#505050", strokeWidth: 3}} fill="#505050"/>
                                       <Scatter dataKey="cash_position" line={{stroke: "#C8C8C8", strokeWidth: 3}} fill="#C8C8C8"/>
                                   </ComposedChart>
                               </Card>
                           </div>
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
