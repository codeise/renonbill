import React, {useEffect, useState} from "react"
import Container from "react-bootstrap/Container";
import Table from "./Table";
import EditCase from "./EditCase";
import EquipmentSetup from "./EquipmentSetup";
import Row from "react-bootstrap/Row";
import {Col} from "react-bootstrap";
import {fetch} from "./commonFunctions";

let columns = [
    {
        name: 'n',
        selector: 'params.n'
    },
    {
        name: 'n dw',
        selector: 'params.ndw'
    },
    {
        name: 'n flo',
        selector: 'params.nflo'
    }, {

        name: 'Country',
        selector: 'params.country'
    },
    {
        name: 'City',
        selector: 'params.city'
    },
    {
        name: 'Bild. Type',
        selector: 'params.buildType'
    },
    {
        name: 'Year',
        selector: 'params.year'
    },
    {
        name: 'Floor(Plt) Area',
        selector: 'params.floorArea'
    },
    {
        name: 'Invest.',
        selector: 'params.invest'
    },
    {
        name: 'Net Inv.',
        selector: 'params.netInv'
    },
    {
        name: 'NPV',
        selector: 'params.npv'
    },
    {
        name: 'NPV/m2',
        selector: 'params.npvM2'
    },
    {
        name: 'IRR',
        selector: 'params.irr'
    },
    {
        name: 'IRR-DRate',
        selector: 'params.irrDRate'
    },
    {
        name: 'DRate',
        selector: 'params.dRate'
    },
    {
        name: 'PI',
        selector: 'params.pi'
    },
    {
        name: 'DPBack',
        selector: 'params.dpBack'
    }
];

function Project(props) {
    const prefix = props.prefix + "Project_"
    const id = props.match.params.id;
    const cases = props.state ? props.state[prefix + "cases"] : null;
    function fetchCases() {
        return fetch('http://127.0.0.1:8000/api/cases/', "GET", {}, props.dispatch,
            prefix + "cases")
    }

    useEffect(() => {
        if (props.dispatch) fetchCases()
    }, [props.dispatch])

    useEffect(() => {
        console.log(cases)
    }, [cases])

    return (
        <div>
            <Container>
                {(cases && !cases.isLoading) ?
                    <Table items={cases.data} columns={columns} actions="" title={"Project" + id}/> : null}
                <Row className="mt-3">
                    <Col>
                        <EditCase prefix={prefix}/>
                    </Col>
                    <Col>
                        <EquipmentSetup prefix={prefix}/>
                    </Col>
                </Row>
            </Container>
        </div>
    )
}

export default Project