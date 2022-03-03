import React from "react";
import {Modal, Tab, Tabs} from "react-bootstrap";
import Button from "react-bootstrap/Button";
import {getPropsAreEqualFunction} from "./commonFunctions";
import DataTable from "react-data-table-component";
import {conditionalRowStyles, project_styles} from "./common_styles";
import {Col} from "antd";
import Card from "react-bootstrap/Card";
import {Bar, ComposedChart, CartesianGrid, Line, ReferenceLine, Tooltip, XAxis, YAxis, Scatter, Legend} from "recharts";
import {
    getCashValuesColumns,
    getEnergySavingsGeneratedColumns, getEnergySavingsTotalColumns, getInvestmentsColumns,
    getOnBillComponentsColumns, getOperationalCostsColumns,
    getRenovationsColumns,
    getResultsColumns, getRevenuesColumn, getRevenuesColumns
} from "./Services/BusinessPlan";

function getVarsFromState(state, prefix) {
    return {
        projectParamsBpYear: state["Project_params"].bp_year,
        schemeYear: state["BusinessPlan_schemeYear"],
        graphValues: state["BusinessPlan_graphValues"],
        resultsDataRows: state["BusinessPlan_resultsDataRows"],
        onBillComponentsDataRows: state["BusinessPlan_onBillComponentsDataRows"],
        energySavingsGeneratedDataRows: state["BusinessPlan_energySavingsGeneratedDataRows"],
        renovationsDataRows: state["BusinessPlan_renovationsDataRows"],
        investmentsDataRows: state["BusinessPlan_investmentsDataRows"],
        operationalCostsDataRows: state["BusinessPlan_operationalCostsDataRows"],
        revenuesDataRows: state["BusinessPlan_revenuesDataRows"],
        cashValuesDataRows: state["BusinessPlan_cashDataRows"],
        energySavingsTotalDataRows: state["BusinessPlan_energySavingsTotalDataRows"],
    }
}

function getPrefix(prefix = null) {
    return "BusinessPlanOutputModal_"
}

const BusinessPlanOutputModal = React.memo(function (props) {
    const prefix = getPrefix()
    const state = getVarsFromState(props.state)
    const {handleClose} = props
    const {
        projectParamsBpYear,
        schemeYear,
        resultsDataRows,
        onBillComponentsDataRows,
        energySavingsGeneratedDataRows,
        renovationsDataRows,
        graphValues,
        investmentsDataRows,
        operationalCostsDataRows,
        revenuesDataRows,
        cashValuesDataRows,
        energySavingsTotalDataRows
    } = state

    let max_year = 0;
    (graphValues ?? []).forEach(v => {
        if (Object.keys(v).length > max_year) {
            max_year = Object.keys(v).length
        }
    })
    let graph_values = Array.from({length: max_year}, (element, index) => (
        {
            "investments": 0,
            "operational_costs": 0,
            "revenues": 0,
            "profits": 0,
            "cash_position": 0,
            "year": index + 1
        }));
    const graph_keys = ["investments", "operational_costs", "revenues", "profits", "cash_position"];
    (graphValues ?? []).forEach(function (arr, i) {
        Object.keys(arr).forEach(function (key, index) {
            graph_values[index][graph_keys[i]] = arr[key]
        })
    })

    return (
        <Modal show={true} animation={false} dialogClassName="output-modal-w" onHide={handleClose}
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
                                <DataTable columns={getResultsColumns(projectParamsBpYear)}
                                           data={resultsDataRows}
                                           customStyles={project_styles}
                                           noHeader={true}
                                           conditionalRowStyles={conditionalRowStyles}
                                           className="sliderTable"/>

                            </Card>
                        </Col>
                        <Col sm="12" className="mt-2">
                            <div className="mb-2">Onbill Components</div>
                            <Card>
                                <DataTable columns={getOnBillComponentsColumns(projectParamsBpYear)}
                                           data={onBillComponentsDataRows}
                                           customStyles={project_styles}
                                           noHeader={true}
                                           conditionalRowStyles={conditionalRowStyles}
                                           className="sliderTable"/>

                            </Card>
                        </Col>
                        <Col sm="12" className="mt-2">
                            <div className="mb-2">Energy savings generated each year (kWh/year)</div>
                            <Card>
                                <DataTable columns={getEnergySavingsGeneratedColumns(projectParamsBpYear)}
                                           data={energySavingsGeneratedDataRows}
                                           customStyles={project_styles}
                                           noHeader={true}
                                           conditionalRowStyles={conditionalRowStyles}
                                           className="sliderTable"/>
                            </Card>
                        </Col>
                        <Col sm="12" className="mt-2">
                            <div className="mb-2">Number of energy efficiency renovations</div>
                            <Card>
                                <DataTable columns={getRenovationsColumns(projectParamsBpYear)}
                                           data={renovationsDataRows}
                                           customStyles={project_styles}
                                           noHeader={true}
                                           conditionalRowStyles={conditionalRowStyles}
                                           className="sliderTable"/>
                            </Card>
                        </Col>
                        <Col sm="12" className="mt-2">
                            <div className="mb-2">Investments</div>
                            <Card>
                                <DataTable columns={getInvestmentsColumns(projectParamsBpYear)}
                                           data={investmentsDataRows}
                                           customStyles={project_styles}
                                           noHeader={true}
                                           conditionalRowStyles={conditionalRowStyles}
                                           className="sliderTable"/>
                            </Card>
                        </Col>
                        <Col sm="12" className="mt-2">
                            <div className="mb-2">Operational Costs</div>
                            <Card>
                                <DataTable columns={getOperationalCostsColumns()}
                                           data={operationalCostsDataRows}
                                           customStyles={project_styles}
                                           noHeader={true}
                                           conditionalRowStyles={conditionalRowStyles}
                                           className="sliderTable"/>
                            </Card>
                        </Col>
                        <Col sm="12" className="mt-2">
                            <div className="mb-2">Revenues</div>
                            <Card>
                                <DataTable columns={getRevenuesColumns(schemeYear)}
                                           data={revenuesDataRows}
                                           customStyles={project_styles}
                                           noHeader={true}
                                           conditionalRowStyles={conditionalRowStyles}
                                           className="sliderTable"/>
                            </Card>
                        </Col>
                        <Col sm="12" className="mt-2">
                            <div className="mb-2">Cash Values</div>
                            <Card>
                                <DataTable columns={getCashValuesColumns(schemeYear)}
                                           data={cashValuesDataRows}
                                           customStyles={project_styles}
                                           noHeader={true}
                                           conditionalRowStyles={conditionalRowStyles}
                                           className="sliderTable"/>
                            </Card>
                        </Col>
                        <Col sm="12" className="mt-2">
                            <div className="mb-2">Total Energy Savings</div>
                            <Card>
                                <DataTable columns={getEnergySavingsTotalColumns(schemeYear)}
                                           data={energySavingsTotalDataRows}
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
                                        <Legend/>
                                        <Bar dataKey="investments" fill="#373C78" barSize={25}/>
                                        <Bar dataKey="operational_costs" fill="#96C3B3" barSize={25}/>
                                        <Bar dataKey="revenues" fill="#FAAF14" barSize={25}/>
                                        <Scatter dataKey="profits" line={{stroke: "#505050", strokeWidth: 3}}
                                                 fill="#505050"/>
                                        <Scatter dataKey="cash_position" line={{stroke: "#C8C8C8", strokeWidth: 3}}
                                                 fill="#C8C8C8"/>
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
                            onClick={handleClose}>Cancel</Button>
                </div>
            </Modal.Footer>
        </Modal>
    );

}, getPropsAreEqualFunction(getVarsFromState, getPrefix))

export default BusinessPlanOutputModal
