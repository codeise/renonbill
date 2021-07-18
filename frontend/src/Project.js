import React, {useState} from "react"
import Container from "react-bootstrap/Container";
import Table from "./Table";
import EditCase from "./EditCase";
import EquipmentSetup from "./EquipmentSetup";
import Row from "react-bootstrap/Row";
import {Col, Image} from "react-bootstrap";
import Card from "react-bootstrap/Card";
import {Tab, Tabs} from "react-bootstrap";
import Button from "react-bootstrap/Button";
import ComboBox from "./ComboBox";

const columns = [
    {
        name: 'Country',
        selector: 'country'
    },
    {
        name: 'City',
        selector: 'city'
    },
    {
        name: 'Bild. Type',
        selector: 'buildType'
    },
    {
        name: 'Year',
        selector: 'year'
    },
    {
        name: 'Floor(Plt) Area',
        selector: 'floorArea'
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
        selector: 'invest'
    },
    {
        name: 'Net Inv.',
        selector: 'netInv'
    },
    {
        name: 'NPV',
        selector: 'npv'
    },
    {
        name: 'NPV/m2',
        selector: 'npvM2'
    },
    {
        name: 'IRR',
        selector: 'irr'
    },
    {
        name: 'IRR-DRate',
        selector: 'irrDRate'
    },
    {
        name: 'DRate',
        selector: 'dRate'
    },
    {
        name: 'PI',
        selector: 'pi'
    },
    {
        name: 'DPBack',
        selector: 'dpBack'
    },
    /*{
        cell: row => <div className="dots"></div>,
        allowOverflow: true,
        button: true,
        width: '56px', // custom width for icon button
        width: '56px', // custom width for icon button
    },*/];
const items = [
    {
        n: 1, ndw: 1, nflo: 1, country: "Germany", city: "Muhchen", buildType: "apartment",
        year: "1991-2005", floorArea: 120, invest: 355135.8, netInv: 355135.8, npv: -11623.1,
        npvM2: -83.02, irr: 3.4, irrDRate: -4.6, dRate: 8.0, pi: .67, dpBack: 38.0
    },
    {
        n: 1, ndw: 1, nflo: 1, country: "Germany", city: "Berlin", buildType: "apartment",
        year: "1991-2005", floorArea: 120, invest: 355135.8, netInv: 355135.8, npv: -11623.1,
        npvM2: -83.02, irr: 3.4, irrDRate: -4.6, dRate: 8.0, pi: .67, dpBack: 38.0
    },
    {
        n: 1, ndw: 1, nflo: 1, country: "Germany", city: "Hamburg", buildType: "apartment",
        year: "1991-2005", floorArea: 120, invest: 355135.8, netInv: 355135.8, npv: -11623.1,
        npvM2: -83.02, irr: 3.4, irrDRate: -4.6, dRate: 8.0, pi: .67, dpBack: 38.0
    },
    {
        n: 1, ndw: 1, nflo: 1, country: "Germany", city: "Hamburg", buildType: "apartment",
        year: "1991-2005", floorArea: 120, invest: 355135.8, netInv: 355135.8, npv: -11623.1,
        npvM2: -83.02, irr: 3.4, irrDRate: -4.6, dRate: 8.0, pi: .67, dpBack: 38.0
    }
]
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


function Project() {
    const [show, setShow] = useState(false);

    const handleShow = () => {
        setShow(true)
    };
    const actions = (
        <Button variant="primary" size="sm" className="rb-button rb-green-button" onClick={handleShow}>Add Case</Button>
    );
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
                                <Col sm="4" className="center"> <Image src="renonbill_logo.png"
                                                                       className="rb-logo"/></Col>

                            </Row>
                        </Col>

                    </Row>
                    <Tabs defaultActiveKey="caseDefinition" id="tabs1" className="border-bottom mb-3">
                        <Tab eventKey="caseDefinition" title="Case Definition" tabClassName="tab-text-color">
                            <Table items={items} columns={columns} actions={actions} customStyles={customStyles}
                                   title="Project 1"
                                   handleShow={handleShow} theme="solarized"
                            />
                            <Row className="mt-3">
                                <Col sm="5">
                                    <EditCase/>
                                </Col>
                                <Col sm="7">
                                    <EquipmentSetup/>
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