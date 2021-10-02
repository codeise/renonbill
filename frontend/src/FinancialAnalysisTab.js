import React, {useEffect} from "react"
import {Col} from "react-bootstrap";
import Row from "react-bootstrap/Row";
import {
    ComposedChart,
    ScatterChart,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ReferenceLine,
    Scatter,
} from 'recharts';
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Card from "react-bootstrap/Card";
import DataTable from "react-data-table-component";
import MonteCarloSetupModal from "./MonteCarloSetupModal";
import {conditionalRowStyles} from "./common_styles";
import {getPropsAreEqualFunction, safeN} from "./commonFunctions";
import {keyValueUpdateAction} from "./actions";
import {
    dotsData,
    greenDotsData,
    mcNpvColumns, mcNpvRiskColumns, mcRiskValues,
    mcValues,
    npvColumns,
    styles,
    verticalData
} from "./mock_data";
import {fetchFinancialAnalysisData} from "./CoreFunctions";
import {FinancialAnalysis_financialLabel_default} from "./defaultState";
import {editProjectParams} from "./Services/Project";

function getVarsFromState(state, prefix) {
    return {
        showMonteCarloSetup: state[prefix + "showMonteCarloSetup"],
        monteCarloParams: state["MonteCarlo_current"],
        financialData: state[prefix + "financialData"],
        project_params: state["Project_params"],
        taxCheck: state[prefix + "taxCheck"],
        taxAmount: state[prefix + "taxAmount"],
        taxRefundTime: state[prefix + "taxRefundTime"],
        loanCheck: state[prefix + "loanCheck"],
        loanRate: state[prefix + "loanRate"],
        loanAmount: state[prefix + "loanAmount"],
        loanRefundTime: state[prefix + "loanRefundTime"],
        financialLabel: state[prefix + "financialLabel"],
        consumptionData: state["Project_Details_consumptionData"]
    }
}

function getPrefix(prefix = null) {
    return "FinancialAnalysis_"
}

const UpperGraphs = React.memo(function (props) {
    const handleMonteCarloShow = () => props.dispatch(keyValueUpdateAction(props.prefix + "showMonteCarloSetup", true))
    const setTaxCheck = () => {
        props.dispatch(keyValueUpdateAction(props.prefix + "taxCheck", !taxCheck))
    }
    const setTaxAmount = (value) => {
        props.dispatch(keyValueUpdateAction(props.prefix + "taxAmount", value))
    }
    const setTaxRefundTime = (value) => {
        props.dispatch(keyValueUpdateAction(props.prefix + "taxRefundTime", value))
    }
    const setLoanCheck = () => {
        props.dispatch(keyValueUpdateAction(props.prefix + "loanCheck", !loanCheck))
    }
    const setLoanRate = (value) => {
        props.dispatch(keyValueUpdateAction(props.prefix + "loanRate", value))
    }
    const setLoanAmount = (value) => {
        props.dispatch(keyValueUpdateAction(props.prefix + "loanAmount", value))
    }
    const setLoanRefundTime = (value) => {
        props.dispatch(keyValueUpdateAction(props.prefix + "loanRefundTime", value))
    }
    const state = getVarsFromState(props.state, props.prefix)
    const project_params = state["project_params"]
    const taxCheck = state["taxCheck"]
    const financialData = state["financialData"]
    const intervention_cost = state["consumptionData"]["intervention_cost"]
    const {npv_vector, Labvan, Labelinvest, LabPI, LabIRR, Labvan_max, Labvan_min, pb_zero, dpb_zero} = financialData
    const taxAmount = state["taxAmount"]
    const taxRefundTime = state["taxRefundTime"]
    const loanCheck = state["loanCheck"]
    const loanRate = state["loanRate"]
    const loanAmount = state["loanAmount"]
    const loanRefundTime = state["loanRefundTime"]
    const npv_graph_data = npv_vector.map(e => {
        return {pv: e}
    })

    return <div>
        <Row>
            <Col sm="6">
                <Card className="npv-graph">
                    <Card.Header className="graph-header">NPV</Card.Header>
                    <div className="mt-3">
                        <BarChart width={500} height={350} data={npv_graph_data}>
                            <CartesianGrid strokeDasharray="3 3"/>
                            <XAxis dataKey="pv" height={8} tick={false}/>
                            <YAxis domain={[Labvan_min, Labvan_max]}/>
                            <Tooltip/>
                            <ReferenceLine y={0} stroke="#000"/>
                            <Bar dataKey="pv" fill="#8884d8"/>
                        </BarChart>
                    </div>
                </Card>
                <div className="graph-small-title fa-text">
                    <div className="d-flex">
                        <div className="">intervention cost</div>
                        &nbsp;&nbsp;
                        <div className="important-results">{intervention_cost}</div>
                        <div className="ml-auto mr-5">yrs.</div>
                    </div>
                    <div className="d-flex">
                        <div className="">investment cost</div>
                        &nbsp;&nbsp;&nbsp;
                        <div className="important-results">{Labelinvest}</div>
                    </div>

                </div>

            </Col>
            <Col sm="6">
                <div className="d-flex">
                    <Button className="fa-small-button rb-button rb-purple-button"
                            onClick={() => editProjectParams(props.project_id, {
                                ...project_params,
                                incentives_check: taxCheck,
                                'incentives_amount_%': taxAmount,
                                incentives_refund_years: taxRefundTime,
                                loan_check: loanCheck,
                                'loan_amount_%': loanAmount,
                                loan_refund_years: loanRefundTime,
                                loan_rate: loanRate,
                            }).then(() => fetchFinancialAnalysisData(props.dispatch, props.project_id))}>Run</Button>
                    <div style={{width: "50px"}} className="ml-2 mr-2">
                        <Form.Control placeholder="0" size="sm" onChange={() => {
                            console.log("changed")
                        }} type="number" min={0}/></div>
                    <Form.Label>time horizon, yrs.</Form.Label>
                    <div className="ml-auto">
                        <Button className="rb-button rb-purple-button"
                                onClick={handleMonteCarloShow}>Monte Carlo Setup</Button>
                    </div>

                </div>
                <Card className="mt-4">
                    <DataTable
                        data={{
                            npv: Labvan + " Є",
                            irr: LabIRR + " %",
                            pi: LabPI,
                            pbp: pb_zero,
                            dpbp: dpb_zero
                        }}
                        columns={npvColumns}
                        customStyles={styles}
                        noHeader={true}
                        conditionalRowStyles={conditionalRowStyles}
                    />
                </Card>
                <div className="d-flex mt-4">
                    <div className="flex-even">
                        <Card className="p-3 mr-3">
                            <Form.Check checked={taxCheck} onChange={setTaxCheck} label="Tax Incentive"
                                        className="mb-1"/>
                            <div className="form-group d-flex mt-2">
                                <div style={{width: "50px"}}>
                                    <Form.Control type="number" size="sm" min={0}
                                                  onChange={e => setTaxAmount(safeN(e.target.value))}
                                                  value={taxAmount}/>
                                </div>
                                <Form.Label className="ml-2">amount %</Form.Label>
                            </div>
                            <div className="form-group d-flex mt-2">
                                <div style={{width: "50px"}}>
                                    <Form.Control type="number" size="sm" min={0}
                                                  onChange={e => setTaxRefundTime(safeN(e.target.value))}
                                                  value={taxRefundTime}/>
                                </div>
                                <Form.Label className="ml-2">refund time, yrs.</Form.Label>
                            </div>
                        </Card>
                    </div>
                    <div className="flex-even">
                        <Card className="p-3">
                            <div className="d-flex">
                                <Form.Check checked={loanCheck} onChange={setLoanCheck} label="Loan" className="mr-4"/>
                                <div style={{width: "50px", marginTop: "-5px"}}>
                                    <Form.Control type="number" size="sm" min={0}
                                                  onChange={e => setLoanRate(safeN(e.target.value))}
                                                  value={loanRate}/>
                                </div>
                                <Form.Label className="ml-2">loan rate, %</Form.Label>
                            </div>
                            <div className="form-group d-flex mt-2">
                                <div style={{width: "50px"}}>
                                    <Form.Control type="number" size="sm" min={0}
                                                  onChange={e => setLoanAmount(safeN(e.target.value))}
                                                  value={loanAmount}/>
                                </div>
                                <Form.Label className="ml-2">loan amount, %</Form.Label>
                            </div>
                            <div className="form-group d-flex mt-2">
                                <div style={{width: "50px"}}>
                                    <Form.Control type="number" size="sm" min={0}
                                                  onChange={e => setLoanRefundTime(safeN(e.target.value))}
                                                  value={loanRefundTime}/>
                                </div>
                                <Form.Label className="ml-2">refund time, yrs.</Form.Label>
                            </div>
                        </Card>
                    </div>
                </div>

            </Col>
        </Row>
        <Row className="mt-3">
            <Col sm="8" style={{maxWidth: "60%"}}>
            </Col>
            <Col sm="4" style={{minWidth: "40%"}}>
            </Col>
        </Row>
    </div>
}, getPropsAreEqualFunction(getVarsFromState, getPrefix))


const LowerGraphs = React.memo(function (props) {
    const setFinancialLabel = l => props.dispatch(keyValueUpdateAction(props.prefix + "financialLabel", l))
    const financialLabel = props.state["financialLabel"]

    function fetchFinancialData() {
        setFinancialLabel("Running...")
        return fetchFinancialAnalysisData(props.dispatch, props.project_id)
            .then(() => setFinancialLabel(FinancialAnalysis_financialLabel_default))
    }

    return <React.Fragment>
        <Col sm="8" style={{maxWidth: "60%"}}>

            <Card>
                <Card.Header className="graph-header">MC NPV</Card.Header>
                <div className="d-flex">
                    <ScatterChart
                        width={450}
                        height={390}
                        margin={{
                            top: 20,
                            right: 20,
                            bottom: 20,
                            left: 20,
                        }}
                    >
                        <CartesianGrid/>
                        <XAxis type="number" dataKey="x" height={1} unit="yrs" domain={[0, 120]}
                               tick={false}/>
                        <YAxis type="number" width={45} dataKey="y"/>
                        <Tooltip cursor={{strokeDasharray: '3 3'}}/>
                        <Scatter data={dotsData} fill="#8884d8"/>
                        <Scatter data={greenDotsData} fill="#47B371"/>
                    </ScatterChart>

                    <ComposedChart
                        layout="vertical"
                        width={160}
                        height={390}
                        data={verticalData}
                        margin={{
                            top: 20,
                            bottom: -10
                        }}

                    >
                        <CartesianGrid/>
                        <XAxis type="number" tick={false}/>
                        <YAxis width={0} dataKey="name" type="category" scale="band" tick={false}/>
                        <Tooltip/>
                        <Bar dataKey="pv" fill="#8884d8"/>
                    </ComposedChart>
                </div>
            </Card>

            <div className="d-flex">
                <div className="yrs-label graph-small-title">yrs.</div>
                <div className="graph-small-title fa-text">
                    <div className="d-flex" style={{marginLeft: "-30px"}}>
                        <div className="">Loss risk</div>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                        <div className="important-results">100.0</div>
                        &nbsp; %
                    </div>
                    <div className="d-flex" style={{marginLeft: "-30px"}}>
                        <div className="">Cond. loss</div>
                        &nbsp;&nbsp;
                        <div className="important-results">-1195</div>
                        &nbsp; €
                    </div>
                </div>
            </div>

        </Col>
        <Col sm="4" style={{minWidth: "40%"}}>
            <div className="mb-4">
                <Card>
                    <Card.Body>
                        <div className="d-flex">
                            <div className="fa-title">Monte Carlo Analysis</div>
                            <div style={{width: "70px"}} className="ml-3 mr-2">
                                <Form.Control value="1500" size="sm" type="number" min={0} onChange={() => {
                                    console.log("changed")
                                }}/>
                            </div>
                            <Button className="ml-2 fa-small-button rb-button rb-purple-button"
                                    disabled={financialLabel === "Running..."}
                                    onClick={() => fetchFinancialData()}>
                                {financialLabel}
                            </Button>
                        </div>

                    </Card.Body>
                </Card>
            </div>
            <Card style={{height: "max-content"}}>
                <DataTable
                    data={mcValues}
                    columns={mcNpvColumns}
                    customStyles={styles}
                    noHeader={true}
                    conditionalRowStyles={conditionalRowStyles}
                />
            </Card>
            <Card className="mt-4" style={{height: "max-content"}}>
                <DataTable
                    data={mcRiskValues}
                    columns={mcNpvRiskColumns}
                    customStyles={styles}
                    noHeader={true}
                    conditionalRowStyles={conditionalRowStyles}
                />
            </Card>
        </Col>
    </React.Fragment>
}, getPropsAreEqualFunction(() => {
}, () => null))

const FinancialAnalysisTab = React.memo(function (props) {
    const prefix = getPrefix()
    const dispatch = props.dispatch
    const state = getVarsFromState(props.state, prefix)
    const showMonteCarlo = state["showMonteCarloSetup"]

    return (
        <div>
            <UpperGraphs dispatch={dispatch} project_id={props.project_id} state={props.state} prefix={prefix}/>
            <Row>
                <LowerGraphs dispatch={dispatch} project_id={props.project_id} state={props.state} prefix={prefix}/>
                {
                    showMonteCarlo ? <MonteCarloSetupModal dispatch={props.dispatch} state={props.state}
                                                           project_id={props.project_id}/> : null
                }
            </Row>
        </div>

    )
}, getPropsAreEqualFunction(getVarsFromState, getPrefix))

export default FinancialAnalysisTab