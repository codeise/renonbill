import React, {useEffect} from "react"
import Container from "react-bootstrap/Container";
import EditCase from "./EditCase";
import EquipmentSetup from "./EquipmentSetup";
import Row from "react-bootstrap/Row";
import {Col} from "react-bootstrap";
import Card from "react-bootstrap/Card";
import {Tab, Tabs} from "react-bootstrap";
import Header from "./Header";
import EditCaseFinancialAnalysis from "./EditCaseFinancialAnalysis";
import Details from "./Details";
import CasesTable from "./CasesTable";
import FinancialAnalysisTab from "./FinancialAnalysisTab";
import {fetchCases} from "./Services/Case";
import EngineeringAnalysis from "./EngineeringAnalysis";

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
                            <EngineeringAnalysis/>
                        </Tab>
                        <Tab eventKey="financialAnalysis" title="Financial Analysis">
                            <FinancialAnalysisTab/>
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