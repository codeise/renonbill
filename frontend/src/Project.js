import React, {useEffect, useState} from "react"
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
import ProjectRatingTab from "./ProjectRatingTab";
import {fetchCases} from "./Services/Case";
import EngineeringAnalysis from "./EngineeringAnalysis";
import NonEnergyBenefitsTab from "./NonEnergyBenefitsTab";
import ReportTab from "./ReportTab";
import {fetch} from "./commonFunctions";
import {BASE_URL} from "./environment_vars";
import {prefixUpdateAction} from "./actions";
import DataTable from "react-data-table-component";
import Form from "react-bootstrap/Form";
import {conditionalRowStyles} from "./common_styles";
import MonteCarloSetupModal from "./MonteCarloSetupModal";

function Project(props) {
    const dispatch = props.dispatch
    const state = props.state
    const prefix = "Project_"
    const project_id = parseInt(props.match.params.id);
    const cases = state[prefix + "cases"]
    const inputsDisabled = cases.selected.length !== 1;
    const [casesFetched, setCasesFetched] = useState(false)
    const showMonteCarlo = state["Header_showMonteCarloSetup"]

    let rateColumn = [
        {
            name: '',
            selector: 'columnName',
        },
        {
            name: 'Churn Rate',
            selector: 'churnRate',
            cell: row => <div className="mt-1 mb-1">
                <Form.Control className="input-style" size="sm" type="text"
                              onChange={() => {
                                  console.log("changed")
                              }}
                              value={row.churnRate}
                              disabled=""
                              placeholder=""/>
            </div>
        },
        {
            name: 'Default Rate',
            selector: 'defaultRate',
            cell: row => <div className="mt-1 mb-1">
                <Form.Control className="input-style" size="sm" type="text"
                              onChange={() => {
                                  console.log("changed")
                              }}
                              value={row.defaultRate}
                              disabled=""
                              placeholder=""/>
            </div>
        }
    ];
    const rateData=[
        {
            columnName:'exp. val',
            churnRate: '0',
            defaultRate: '0',
        },
        {
            columnName:'95% c.b.',
            churnRate: '0',
            defaultRate: '0',
        },
    ]
    const styles = {
        table: {
            style: {
                backgroundColor: "transparent",
            },
        },
        rows: {
            style: {
                backgroundColor: "transparent",
                minHeight: '26px',
            }
        },
        headCells: {
            style: {
                fontSize: '13px',
                fontWeight: 500,
            },
        },
        headRow: {
            style: {
                backgroundColor: '#e6ebff',
                minHeight: '32px',
            },
        },
        cells: {
            style: {
                backgroundColor: "transparent",
                fontSize: '12px',
            },
        }
    };

    useEffect(() => {
        fetchCases(project_id, dispatch, prefix).then(r => setCasesFetched(true))
        fetch(BASE_URL + 'api/projects/' + project_id, "GET", {})
            .then(r => {
                if (Object.keys(r.data.params).length > 0) {
                    dispatch(prefixUpdateAction("Project_params", r.data.params))
                }
            })
    }, [project_id, dispatch, prefix])

    useEffect(() => {
        console.log("PROJECT RENDERED")
    })

    return (
        <Container className="pt-3">
            <Card>
                <Card.Body className="h-100 bgi"
                           style={{backgroundColor: 'rgb(243 243 243)', backgroundImage: "url(/renonbill_home1.jpg)"}}>
                </Card.Body>

                <Card.Body className="h-100 card-min-height"
                           style={{backgroundColor: 'transparent', zIndex: 999}}>
                    <Header show_back_to_home={true} dispatch={dispatch} state={state} project_id={project_id}
                            comboboxVisible={true} monteCarloVisible={true}/>
                    <Tabs defaultActiveKey="caseDefinition" id="tabs1" className="border-bottom mb-3 ml-0">
                        <Tab eventKey="caseDefinition" title="Case Definition" tabClassName="tab-text-color">
                            <CasesTable state={state} dispatch={dispatch} prefix={prefix} project_id={project_id}/>
                            <Row className="mt-3">
                                <Col sm="5">
                                    {casesFetched ?
                                        <EditCase caseToEdit={cases.selected.length === 1 ? cases.selected[0] : null}
                                                  dispatch={dispatch} state={state}
                                                  inputsDisabled={inputsDisabled}
                                                  prefix={prefix}/> : null}
                                </Col>
                                <Col sm="7">
                                    <EquipmentSetup caseToEdit={cases.selected.length === 1 ? cases.selected[0] : null}
                                                    dispatch={dispatch} state={state} prefix={prefix}
                                                    inputsDisabled={inputsDisabled}/>
                                </Col>
                            </Row>
                            <Row className="mt-3 ">
                                <Col sm="5">
                                    <Card className="small-border-radius">
                                        <Card.Header className="my-card-header bold-headers">
                                           Commercial Rating
                                        </Card.Header>
                                        <Card.Body>
                                            <Card>
                                                <DataTable
                                                    data={rateData}
                                                    columns={rateColumn}
                                                    customStyles={styles}
                                                    noHeader={true}
                                                    conditionalRowStyles={conditionalRowStyles}

                                                />
                                            </Card>
                                        </Card.Body>
                                    </Card>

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
                            <EngineeringAnalysis prefix={prefix} state={state} dispatch={dispatch}
                                                 project_id={project_id}/>
                        </Tab>
                        <Tab eventKey="financialAnalysis" title="Financial Analysis">
                            <FinancialAnalysisTab state={state} dispatch={dispatch} project_id={project_id}/>
                        </Tab>
                        <Tab eventKey="projectRating" title="Project Rating">
                            <ProjectRatingTab state={state} dispatch={dispatch} project_id={project_id}/>
                        </Tab>
                        <Tab eventKey="nonEnergyBenefits" title="Non Energy Benefits">
                            <NonEnergyBenefitsTab/>
                        </Tab>
                        <Tab eventKey="report" title="Report">
                            <ReportTab/>
                        </Tab>
                    </Tabs>
                </Card.Body>
            </Card>
            {
                showMonteCarlo ? <MonteCarloSetupModal dispatch={props.dispatch} state={props.state}
                                                       project_id={project_id}/> : null
            }
        </Container>
    )
}

export default Project