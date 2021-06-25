import React, {useState} from "react"
import Container from "react-bootstrap/Container";
import Table from "./Table";
import AddProjectModal from "./AddProjectModal";
import Button from "react-bootstrap/Button";
import {BoxArrowUp, FolderSymlink} from "react-bootstrap-icons";
import {defaultThemes} from "react-data-table-component";

const columns = [
    {
        name: 'n',
        selector: 'n'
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
const actions = (
    <div></div>
);

function Project() {
    const [show, setShow] = useState(false);

    const handleShow = () => {
        setShow(true)
    };

    return (
        <div className="gray-background vh-100">
            <Container>
                <div className="row">

                </div>
                <Table items={items} columns={columns} actions={actions} title="Project 1" handleShow={handleShow}/>

            </Container>
        </div>
    )
}

export default Project