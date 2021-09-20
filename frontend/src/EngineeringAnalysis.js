import React from "react"
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import {Col} from "react-bootstrap";
import Typography from "@material-ui/core/Typography";
import Card from "react-bootstrap/Card";
import {Bar, BarChart} from "recharts";
import {uvData} from "./mock_data";
import Button from "react-bootstrap/Button";
import ComboBox from "./ComboBox";
import DataTable from "react-data-table-component";
import {billColumns, energyColumns, investColumns} from "./tables_columns";
import {conditionalRowStyles, energyStyles} from "./common_styles";
import {dispatchSetField, getPropsAreEqualFunction} from "./commonFunctions";
import {fetchMonteCarloData} from "./CoreFunctions";
import {keyValueUpdateAction} from "./actions";

function getVarsFromState(state, prefix) {
    return {
        monteCarloData: state[prefix + "monteCarloData"],
        type: state[prefix + "type"],
        project_params: state["Project_params"],
        monte_carlo_label: state[prefix + "monteCarloLabel"]
    }
}

function getPrefix(prefix) {
    return prefix + "EngineeringAnalysis_"
}

const EngineeringAnalysis = React.memo(function (props) {
    const prefix = getPrefix(props.prefix)
    const {dispatch, project_id} = props
    const state = getVarsFromState(props.state, prefix)
    const numberOfRuns = state["project_params"]["number_of_monte_carlo_runs"]
    const setNumberOfRuns = value => dispatchSetField(dispatch, "Project_params", "number_of_monte_carlo_runs", value)
    const type = state["type"]
    const setType = t => dispatch(keyValueUpdateAction(prefix + "type", t))
    const monteCarloLabel = state["monte_carlo_label"]
    const setMonteCarloLabel = l => dispatch(keyValueUpdateAction(prefix + "monteCarloLabel", l))
    const {
        mm_d, cbd2, mm_f, cbf2, mm_e, cbe2, mm_total, cbtot2, evar_bp, evar, ecvar_bp, ecvar, mm_vc_f, cbvcf2, mm_vc_e,
        cbvce2, mm_vc_total, cbvc2, bvar_bp, bvar, bcvar_bp, bcvar, mm_cost_total, cbfixc2, fixvar_bp, fixvar,
        fixcvar_bp, fixcvar
    } = (state["monteCarloData"][type] ?? state["monteCarloData"])

    const energyData = [
        {energy: "lost", exp: mm_d, confidence: cbd2},
        {energy: "fuel", exp: mm_f, confidence: cbf2},
        {energy: "electric", exp: mm_e, confidence: cbe2},
        {energy: "Total", exp: mm_total, confidence: cbtot2},
        {energy: "Energy At Risk"},
        {energy: "VaR", exp: evar_bp && evar ? `${evar_bp} [${evar}]` : ""},
        {energy: "CVaR", exp: ecvar_bp && ecvar ? `${ecvar_bp} [${ecvar}]` : ""},
    ]
    const billData = [
        {bill: "fuel", exp: mm_vc_f, confidence: cbvcf2},
        {bill: "electric", exp: mm_vc_e, confidence: cbvce2},
        {bill: "Total", exp: mm_vc_total, confidence: cbvc2},
        {bill: "Bill At Risk"},
        {bill: "VaR", exp: bvar_bp && bvar ? `${bvar_bp} [${bvar}]` : ""},
        {bill: "CVaR", exp: bcvar_bp && bcvar ? `${bcvar_bp} [${bcvar}]` : ""},
    ]
    const investData = [
        {invest: "intervention cost", exp: mm_cost_total, confidence: cbfixc2},
        {invest: "VaR", exp: fixvar_bp && fixvar ? `${fixvar_bp} [${fixvar}]` : ""},
        {invest: "CVaR", exp: fixcvar_bp && fixcvar ? `${fixcvar_bp} [${fixcvar}]` : ""}
    ]

    return (
        <Row>
            <Col sm="7">
                <div className="graphs-title">Energy (Planned)</div>
                <Row>
                    <Col sm="4">
                        <Typography color="textSecondary" className="graph-small-title">
                            needed
                        </Typography>
                        <Card style={{width: "100%"}}>

                            <BarChart width={180} height={180} data={uvData}>
                                <Bar dataKey="uv" fill="#8884d8"/>
                            </BarChart>
                        </Card>
                        <div className="d-flex">
                            <Typography color="textSecondary" className="graph-small-title">
                                {/*<div className="d-flex">*/}
                                {/*    <div className="mr-2">mean</div>*/}
                                {/*    <div className="mr-3 important-results">3132</div>*/}
                                {/*    <div className="mr-2">CB95%</div>*/}
                                {/*    <div className="important-results">3132</div>*/}
                                {/*</div>*/}
                            </Typography>
                        </div>
                    </Col>
                    <Col sm="4">
                        <Typography color="textSecondary" className="graph-small-title">
                            fuel
                        </Typography>
                        <Card style={{width: "100%"}}>
                            <BarChart width={180} height={180} data={uvData}>
                                <Bar dataKey="uv" fill="#8884d8"/>
                            </BarChart>
                        </Card>
                        <div className="d-flex">
                            <Typography color="textSecondary" className="graph-small-title">
                                {/*<div className="d-flex">*/}
                                {/*    <div className="mr-2">mean</div>*/}
                                {/*    <div className="mr-3 important-results">3132</div>*/}
                                {/*    <div className="mr-2">CB95%</div>*/}
                                {/*    <div className="important-results">3132</div>*/}
                                {/*</div>*/}
                            </Typography>
                        </div>
                    </Col>
                    <Col sm="4">
                        <Typography color="textSecondary" className="graph-small-title">
                            electric
                        </Typography>
                        <Card style={{width: "100%"}}>
                            <BarChart width={180} height={180} data={uvData}>
                                <Bar dataKey="uv" fill="#8884d8"/>
                            </BarChart>
                        </Card>
                        <div className="d-flex">
                            <Typography color="textSecondary" className="graph-small-title">
                                {/*<div className="d-flex">*/}
                                {/*    <div className="mr-2">mean</div>*/}
                                {/*    <div className="mr-3 important-results">3132</div>*/}
                                {/*    <div className="mr-2">CB95%</div>*/}
                                {/*    <div className="important-results">3132</div>*/}
                                {/*</div>*/}
                            </Typography>
                        </div>
                    </Col>
                </Row>
                <div className="graphs-title mt-2">Bill (Planned)</div>
                <Row>
                    <Col sm="4">
                        <Typography color="textSecondary" className="graph-small-title">
                            fuel
                        </Typography>
                        <Card style={{width: "100%"}}>
                            <BarChart width={180} height={180} data={uvData}>
                                <Bar dataKey="uv" fill="#8884d8"/>
                            </BarChart>
                        </Card>
                        <div className="d-flex">
                            {/*<Typography color="textSecondary" className="graph-small-title">*/}
                            {/*    <div className="d-flex">*/}
                            {/*        <div className="mr-2">mean</div>*/}
                            {/*        <div className="mr-3 important-results">3132</div>*/}
                            {/*        <div className="mr-2">CB95%</div>*/}
                            {/*        <div className="important-results">3132</div>*/}
                            {/*    </div>*/}
                            {/*</Typography>*/}
                        </div>
                    </Col>
                    <Col sm="4">
                        <Typography color="textSecondary" className="graph-small-title">
                            electric
                        </Typography>
                        <Card style={{width: "100%"}}>
                            <BarChart width={180} height={180} data={uvData}>
                                <Bar dataKey="uv" fill="#8884d8"/>
                            </BarChart>
                        </Card>
                        <div className="d-flex">
                            {/*<Typography color="textSecondary" className="graph-small-title">*/}
                            {/*    <div className="d-flex">*/}
                            {/*        <div className="mr-2">mean</div>*/}
                            {/*        <div className="mr-3 important-results">3132</div>*/}
                            {/*        <div className="mr-2">CB95%</div>*/}
                            {/*        <div className="important-results">3132</div>*/}
                            {/*    </div>*/}
                            {/*</Typography>*/}
                        </div>
                    </Col>
                    <Col sm="4">
                        <Typography color="textSecondary" className="graph-small-title">
                            energy bill
                        </Typography>
                        <Card style={{width: "100%"}}>
                            <BarChart width={180} height={180} data={uvData}>
                                <Bar dataKey="uv" fill="#8884d8"/>
                            </BarChart>
                        </Card>
                        <div className="d-flex">
                            {/*<Typography color="textSecondary" className="graph-small-title">*/}
                            {/*    <div className="d-flex">*/}
                            {/*        <div className="mr-2">mean</div>*/}
                            {/*        <div className="mr-3 important-results">3132</div>*/}
                            {/*        <div className="mr-2">CB95%</div>*/}
                            {/*        <div className="important-results">3132</div>*/}
                            {/*    </div>*/}
                            {/*</Typography>*/}
                        </div>
                    </Col>
                </Row>
                <div className="graphs-title mt-2">Intervention costs</div>
                <Row>
                    <Col sm="4">
                        <Card style={{width: "100%"}} className="mt-2">
                            <BarChart width={180} height={180} data={uvData}>
                                <Bar dataKey="uv" fill="#8884d8"/>
                            </BarChart>
                        </Card>
                        <div className="d-flex">
                            <Typography color="textSecondary" className="graph-small-title">
                                {/*<div className="d-flex">*/}
                                {/*    <div className="mr-2">mean</div>*/}
                                {/*    <div className="mr-3 important-results">3132</div>*/}
                                {/*    <div className="mr-2">CB95%</div>*/}
                                {/*    <div className="important-results">3132</div>*/}
                                {/*</div>*/}
                            </Typography>
                        </div>
                    </Col>
                </Row></Col>
            <Col sm="5">
                <Row className="mt-1">
                    <Col sm="4">
                        <Button className="equipment-modal-button rb-button rb-purple-button"
                                disabled={monteCarloLabel === "Running..."}
                                onClick={() => {
                                    setMonteCarloLabel("Running...")
                                    fetchMonteCarloData(dispatch, project_id, numberOfRuns).then(() => setMonteCarloLabel("Run Monte Carlo Analysis"))
                                }}>{monteCarloLabel}
                        </Button>
                    </Col>
                    <Col sm="4">
                        <Form.Control size="sm" type="number" min={0} value={numberOfRuns}
                                      onChange={e => setNumberOfRuns(parseInt(e.target.value))}
                                      placeholder="number of runs"/>
                    </Col>
                    <Col sm="4">
                        <div className="d-flex">
                            <div className="small-combobox">
                                <ComboBox value={type} onChange={e => setType(e.target.value)}
                                          options={["current", "planned", "savings"]}/>

                            </div>
                        </div>
                    </Col>
                </Row>
                <div className="mt-4">
                    <Card>
                        <DataTable
                            data={energyData}
                            columns={energyColumns}
                            customStyles={energyStyles}
                            noHeader={true}
                            conditionalRowStyles={conditionalRowStyles}
                        />
                    </Card>
                    <Card className="mt-4">
                        <DataTable
                            data={billData}
                            columns={billColumns}
                            customStyles={energyStyles}
                            noHeader={true}
                            conditionalRowStyles={conditionalRowStyles}
                        />
                    </Card>
                    <Card className="mt-4">
                        <DataTable
                            data={investData}
                            columns={investColumns}
                            customStyles={energyStyles}
                            noHeader={true}
                            conditionalRowStyles={conditionalRowStyles}
                        />
                    </Card>
                </div>
            </Col>

        </Row>
    );
}, getPropsAreEqualFunction(getVarsFromState, getPrefix))

export default EngineeringAnalysis