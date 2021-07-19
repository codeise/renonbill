import React, {useEffect, useState} from "react"
import Container from "react-bootstrap/Container";
import Table from "./Table";
import EditCase from "./EditCase";
import EquipmentSetup from "./EquipmentSetup";
import Row from "react-bootstrap/Row";
import {fetch} from "./commonFunctions";
import {keyValueUpdateAction, prefixUpdateAction} from "./actions";
import {Col, Image} from "react-bootstrap";
import Card from "react-bootstrap/Card";
import {Tab, Tabs} from "react-bootstrap";
import {addCase, fetchCases, updateSelectedCases} from "./Services/Case";
import Button from "react-bootstrap/Button";
import ComboBox from "./ComboBox";
import _ from "lodash";

let columns = [
    {
        name: 'n',
        selector: 'table_index'
    },
    {
        name: 'n dw',
        selector: 'common_params.numberOfApartments'
    },
    {
        name: 'n flo',
        selector: 'common_params.numberOfFloors'
    }, {

        name: 'Country',
        selector: 'common_params.country'
    },
    {
        name: 'City',
        selector: 'common_params.city'
    },
    {
        name: 'Build. Type',
        selector: 'common_params.buildingType'
    },
    {
        name: 'Year',
        selector: 'common_params.buildingYear'
    },
    {
        name: 'Floor(Pl t) Area',
        selector: 'common_params.floorPlantArea'
    },
];

const customStyles = {
    table: {
        style: {
            backgroundColor: "transparent",
        },
    },
    rows: {
        style: {
            backgroundColor: "transparent",
            minHeight: '40px',
        }
    },
    headCells: {
        style: {
            fontSize: '14px',
            fontWeight: 600,
        },
    },
    headRow: {
        style: {
            backgroundColor: '#e6ebff',
            minHeight: '45px',
        },
    },
    header: {
        style: {
            fontSize: '16px',
            minHeight: '48px',
        },
    },
    cells: {
        style: {
            backgroundColor: "transparent",
            fontSize: '12px',
            /* paddingLeft: '8px', // override the cell padding for data cells
             paddingRight: '8px',*/
        },
    }
};

function Project(props) {
    const prefix = "Project_"
    const id = props.match.params.id;
    const cases = {
        ...props.state[prefix + "cases"], data: props.state[prefix + "cases"].data.map((c, i) => {
            return {...c, table_index: i + 1}
        })
    }

    const [tableDisabled, setTableDisabled] = useState(false)
    const temporaryCase = props.state[prefix + "EditCase_temporaryCase"]

    const actions = (
        !tableDisabled ? <Button variant="primary" size="sm"
                                className="rb-button rb-green-button" onClick={addEmptyCase}>Add Case</Button> : null
    );

    useEffect(() => {
        if (props.dispatch) fetchCases(id, props.dispatch)
    }, [props.dispatch])

    useEffect(() => {
        setTableDisabled(cases.selected.length === 1 && !_.isEqual(cases.selected[0].common_params, temporaryCase))
    }, [cases.selected, temporaryCase])

    function addEmptyCase() {
        addCase(id, {}).then(r => {
            if (r.status === 201) {
                updateSelectedCases(props.dispatch, cases.selectedCount + 1, cases.selected.concat(r.data))
                props.dispatch(keyValueUpdateAction(prefix + "lastAddedCaseID", r.data.id))
            }
        }).then(() => fetchCases(id, props.dispatch))
    }

    function onSelectedRowsChange(o) {
        updateSelectedCases(props.dispatch, o.selectedCount, o.selectedRows)
    }

    return (
        <Container className="pt-3">
            <Card>
                <Card.Body className="h-100 bgi"
                           style={{backgroundColor: 'rgb(243 243 243)', backgroundImage: "url(/renonbill_home1.jpg)"}}>
                </Card.Body>

                <Card.Body className="h-100"
                           style={{backgroundColor: 'transparent', zIndex: 999}}>
                    <Row className="mb-1">
                        <Col>
                            <div className="small-combobox">
                                <ComboBox
                                    options={["MJ/m2", "MJ", "kWh/m2", "kWh"]}/>
                            </div>
                        </Col>
                        <Col>
                            <Row> <Col sm="3"></Col>
                                <Col sm="5">
                                    {/*<div className="mb-2"><ComboBox
                                        options={["all dwellings", "selected dws."]}/></div>*/}
                                    {/*  <ComboBox
                                        options={["MJ/m2", "MJ", "kWh/m2", "kWh"]}/>*/}
                                </Col>
                                <Col sm="4" className="center"> <Image src="/renonbill_logo.png"
                                                                       className="rb-logo"/></Col>

                            </Row>
                        </Col>

                    </Row>
                    <Tabs defaultActiveKey="caseDefinition" id="tabs1" className="border-bottom mb-3">
                        <Tab eventKey="caseDefinition" title="Case Definition" tabClassName="tab-text-color">
                            <Table
                                disabled={tableDisabled}
                                onSelectedRowsChange={onSelectedRowsChange}
                                data={cases.data}
                                columns={columns}
                                actions={actions}
                                title={"Project" + id}
                                customStyles={customStyles}
                                selectableRowSelected={r => cases.selected.filter(c => c.id === r.id).length > 0}
                                selectableRows={true}
                                selectableRowsOnClick={true}
                                theme="solarized"
                            />
                            <Row className="mt-3">
                                <Col sm="5">
                                    <EditCase caseToEdit={cases.selected.length === 1 ? cases.selected[0] : null}
                                              dispatch={props.dispatch} state={props.state}
                                              prefix={prefix}/>
                                </Col>
                                <Col sm="7">
                                    <EquipmentSetup prefix={prefix}/>
                                </Col>
                            </Row>
                        </Tab>
                        <Tab eventKey="engineeringAnalysis" title="Engineering Analysis">
                            <Row>
                                <Col sm="5">
                                    <Card>
                                        <Card.Body>Test</Card.Body>
                                    </Card>
                                </Col>
                                <Col sm="5">
                                </Col>
                            </Row>
                        </Tab>
                        <Tab eventKey="financialAnalysis" title="Financial Analysis">
                            <Row>
                                <Col sm="5">
                                    <Card>
                                        <Card.Body>Test</Card.Body>
                                    </Card>
                                </Col>
                                <Col sm="5">
                                </Col>
                            </Row>
                        </Tab>
                        <Tab eventKey="projectRating" title="Project Rating">
                            <Row>
                                <Col sm="5">
                                    <Card>
                                        <Card.Body>Test</Card.Body>
                                    </Card>
                                </Col>
                                <Col sm="5">
                                </Col>
                            </Row>
                        </Tab>
                        <Tab eventKey="nonEnergyBenefits" title="Non Energy Benefits">
                            <Row>
                                <Col sm="5">
                                    <Card>
                                        <Card.Body>Test</Card.Body>
                                    </Card>
                                </Col>
                                <Col sm="5">
                                </Col>
                            </Row>
                        </Tab>
                        <Tab eventKey="report" title="Report">
                            <Row>
                                <Col sm="5">
                                    <Card>
                                        <Card.Body>Test</Card.Body>
                                    </Card>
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