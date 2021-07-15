import React, {useState} from "react"
import Container from "react-bootstrap/Container";
import Table from "./Table";
import EditCase from "./EditCase";
import EquipmentSetup from "./EquipmentSetup";
import Row from "react-bootstrap/Row";
import {Col} from "react-bootstrap";
import Card from "react-bootstrap/Card";

const columns = [
    {
        name: 'n',
        selector: 'n',
        style:"table-column"
    },
    {
        name: 'n dw',
        selector: 'ndw'
    },
    {
        name: 'n flo',
        selector: 'nflo'
    }, {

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
    }
]
const customStyles = {
    rows: {
        style: {
            /*minHeight: '72px', // override the row height*/
        }
    },
    headCells: {
        style: {
            fontWeight: 600,
        },
    },
    headRow: {
        style: {
            borderTopStyle: 'solid',
            borderTopWidth: '1px',
        },
    },
    cells: {
        style: {
           /* paddingLeft: '8px', // override the cell padding for data cells
            paddingRight: '8px',*/
        },
    },
};

function Project() {
    const [show, setShow] = useState(false);

    const handleShow = () => {
        setShow(true)
    };

    return (

        <Container className="pt-3">
            <Card>
                <Card.Body className="h-100">
                    <Table items={items} columns={columns} actions="" customStyles={customStyles} title="Project 1" handleShow={handleShow}/>
                    <Row className="mt-3">
                        <Col sm="5">
                            <EditCase/>
                        </Col>
                        <Col sm="7">
                            <EquipmentSetup/>
                        </Col>
                    </Row>
                </Card.Body>
            </Card>
        </Container>
    )
}

export default Project