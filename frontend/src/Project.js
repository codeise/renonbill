import React, {useEffect, useState} from "react"
import Container from "react-bootstrap/Container";
import Table from "./Table";
import EditCase from "./EditCase";
import EquipmentSetup from "./EquipmentSetup";
import Row from "react-bootstrap/Row";
import {Col} from "react-bootstrap";
import {fetch} from "./commonFunctions";
import {keyValueUpdateAction, prefixUpdateAction} from "./actions";
import Card from "react-bootstrap/Card";
import {Tab, Tabs} from "react-bootstrap";
import Button from "react-bootstrap/Button";

let columns = [
    {
        name: 'n',
        selector: 'common_params.n'
    },
    {
        name: 'n dw',
        selector: 'common_params.ndw'
    },
    {
        name: 'n flo',
        selector: 'common_params.nflo'
    }, {

        name: 'Country',
        selector: 'common_params.country'
    },
    {
        name: 'City',
        selector: 'common_params.city'
    },
    {
        name: 'Bild. Type',
        selector: 'common_params.buildType'
    },
    {
        name: 'Year',
        selector: 'common_params.year'
    },
    {
        name: 'Floor(Plt) Area',
        selector: 'common_params.floorArea'
    },
    {
        name: 'n',
        selector: 'n',
        style: "table-column"
    },
    {
        name: 'n dw',
        selector: 'ndw'
    },
    {
        name: 'n flo',
        selector: 'nflo'
    },
    {
        name: 'Invest.',
        selector: 'common_params.invest'
    },
    {
        name: 'Net Inv.',
        selector: 'common_params.netInv'
    },
    {
        name: 'NPV',
        selector: 'common_params.npv'
    },
    {
        name: 'NPV/m2',
        selector: 'common_params.npvM2'
    },
    {
        name: 'IRR',
        selector: 'common_params.irr'
    },
    {
        name: 'IRR-DRate',
        selector: 'common_params.irrDRate'
    },
    {
        name: 'DRate',
        selector: 'common_params.dRate'
    },
    {
        name: 'PI',
        selector: 'common_params.pi'
    },
    {
        name: 'DPBack',
        selector: 'common_params.dpBack'
    }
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
    const cases = props.state[prefix + "cases"];

    function fetchCases() {
        return fetch('http://127.0.0.1:8000/api/cases/', "GET", {}, props.dispatch,
            prefix + "cases")
    }

    useEffect(() => {
        if (props.dispatch) fetchCases()
    }, [props.dispatch])

    useEffect(() => {
        // console.log(cases)
    }, [cases])

    function onSelectedRowsChange(o) {
        const {allSelected, selectedCount, selectedRows} = o;
        props.dispatch(prefixUpdateAction(prefix + "cases", {
            allSelected: allSelected,
            selectedCount: selectedCount,
            selected: selectedRows
        }))
    }

    return (
        <Container className="pt-3">
            <Card>
                <Card.Body className="h-100 bgi"
                           style={{backgroundColor: 'rgb(243 243 243)', backgroundImage: "url(/renonbill_home1.jpg)"}}>
                </Card.Body>
                <Card.Body className="h-100"
                           style={{backgroundColor: 'transparent', zIndex: 999}}>
                    <Tabs defaultActiveKey="caseDefinition" id="tabs1" className="border-bottom mb-3">
                        <Tab eventKey="caseDefinition" title="Case Definition" tabClassName="tab-text-color">
                            <Table
                                   onSelectedRowsChange={onSelectedRowsChange}
                                   data={cases.data} columns={columns}
                                   actions=""
                                   title={"Project" + id}
                                   customStyles={customStyles}
                                   theme="solarized"
                            />
                            <Row className="mt-3">
                                <Col sm="5">
                                    <EditCase dispatch={props.dispatch} state={props.state} prefix={prefix}/>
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
                    </Tabs>

                </Card.Body>
            </Card>
        </Container>
    )
}

export default Project