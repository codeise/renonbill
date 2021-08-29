import React, {useEffect} from "react"
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import {Col} from "react-bootstrap";
import Typography from "@material-ui/core/Typography";
import Card from "react-bootstrap/Card";
import {Bar, BarChart} from "recharts";
import {billData, energyData, investData, uvData} from "./mock_data";
import Button from "react-bootstrap/Button";
import ComboBox from "./ComboBox";
import DataTable from "react-data-table-component";
import {billColumns, energyColumns, investColumns} from "./tables_columns";
import {conditionalRowStyles, energyStyles} from "./common_styles";
import {getPropsAreEqualFunction} from "./commonFunctions";

function getVarsFromState(state, prefix) {
    return state
}

const EngineeringAnalysis = React.memo(function (props) {
    useEffect(() => {
        console.log("EngineeringAnalysis render!")
    })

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
                                onClick={() => {
                                    console.log("Monte Carlo Analysis ran")
                                }}>Run Monte Carlo Analysis</Button>


                    </Col>
                    <Col sm="4">
                        <Form.Control size="sm" type="number" min={0}
                                      placeholder="number of runs"/>
                    </Col>
                    <Col sm="4">
                        <div className="d-flex">
                            <div className="small-combobox">
                                <ComboBox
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
}, getPropsAreEqualFunction(getVarsFromState, () => null))

export default EngineeringAnalysis