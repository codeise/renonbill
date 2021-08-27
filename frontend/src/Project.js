import React, {useEffect} from "react"
import Container from "react-bootstrap/Container";
import EditCase from "./EditCase";
import EquipmentSetup from "./EquipmentSetup";
import Row from "react-bootstrap/Row";
import {Col} from "react-bootstrap";
import Card from "react-bootstrap/Card";
import {Tab, Tabs} from "react-bootstrap";
import Button from "react-bootstrap/Button";
import Header from "./Header";
import DataTable from "react-data-table-component";
import Form from "react-bootstrap/Form";
import ComboBox from "./ComboBox";
import {BarChart, Bar} from 'recharts';
import Typography from "@material-ui/core/Typography";
import EditCaseFinancialAnalysis from "./EditCaseFinancialAnalysis";
import Details from "./Details";
import {billColumns, energyColumns, investColumns} from "./tables_columns";
import {conditionalRowStyles, energyStyles} from "./common_styles";
import {billData, energyData, investData, uvData} from "./mock_data";
import CasesTable from "./CasesTable";
import FinancialAnalysisTab from "./FinancialAnalysisTab";
import {fetchCases} from "./Services/Case";

function Project(props) {
    const dispatch = props.dispatch
    const state = props.state
    const prefix = "Project_"
    const project_id = props.match.params.id;
    const cases = state[prefix + "cases"]
    const inputsDisabled = cases.selected.length !== 1;

    useEffect(() => {
        if (dispatch) fetchCases(project_id, dispatch, prefix)
    }, [project_id, dispatch, prefix])

    return (
        <Container className="pt-3">
            <Card>
                <Card.Body className="h-100 bgi"
                           style={{backgroundColor: 'rgb(243 243 243)', backgroundImage: "url(/renonbill_home1.jpg)"}}>
                </Card.Body>

                <Card.Body className="h-100 card-min-height"
                           style={{backgroundColor: 'transparent', zIndex: 999}}>
                    <Header dispatch={dispatch} state={state} project_id={project_id} comboboxVisible={true}/>
                    <Tabs defaultActiveKey="caseDefinition" id="tabs1" className="border-bottom mb-3 ml-0">
                        <Tab eventKey="caseDefinition" title="Case Definition" tabClassName="tab-text-color">
                            <CasesTable state={state} dispatch={dispatch} prefix={prefix} project_id={project_id}/>
                            <Row className="mt-3">
                                <Col sm="5">
                                    <EditCase caseToEdit={cases.selected.length === 1 ? cases.selected[0] : null}
                                              dispatch={dispatch} state={state}
                                              inputsDisabled={inputsDisabled}
                                              prefix={prefix}/>
                                </Col>
                                <Col sm="7">
                                    <EquipmentSetup caseToEdit={cases.selected.length === 1 ? cases.selected[0] : null}
                                                    dispatch={dispatch} state={state} prefix={prefix}
                                                    inputsDisabled={inputsDisabled}/>
                                </Col>
                            </Row>
                            <Row className="mt-3">
                                <Col sm="5">
                                </Col>
                                <Col sm="7">
                                    <EditCaseFinancialAnalysis inputsDisabled={inputsDisabled} dispatch={dispatch}
                                                               state={state} prefix={prefix}/>
                                </Col>
                            </Row>
                        </Tab>
                        <Tab eventKey="details" title="Details">
                            <Details dispatch={dispatch} state={state} project_id={project_id} prefix={prefix}/>
                        </Tab>
                        <Tab eventKey="engineeringAnalysis" title="Engineering Analysis">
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
                        </Tab>
                        <Tab eventKey="financialAnalysis" title="Financial Analysis">
                            <FinancialAnalysisTab conditionalRowStyles={conditionalRowStyles}/>

                        </Tab>
                        <Tab eventKey="projectRating" title="Project Rating">
                            <Row>
                                <Col sm="5">

                                </Col>
                                <Col sm="5">
                                </Col>
                            </Row>
                        </Tab>
                        <Tab eventKey="nonEnergyBenefits" title="Non Energy Benefits">
                            <Row>
                                <Col sm="5">

                                </Col>
                                <Col sm="5">
                                </Col>
                            </Row>
                        </Tab>
                        <Tab eventKey="report" title="Report">
                            <Row>
                                <Col sm="5">

                                </Col>
                                <Col sm="5">
                                </Col>
                            </Row>
                        </Tab>
                    </Tabs>
                </Card.Body>
            </Card>

        </Container>
    )
}

export default Project