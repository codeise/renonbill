import React, {useEffect, useState} from "react"
import Container from "react-bootstrap/Container";
import Table from "./Table";
import EditCase from "./EditCase";
import EquipmentSetup from "./EquipmentSetup";
import Row from "react-bootstrap/Row";
import {Col} from "react-bootstrap";
import {fetch} from "./commonFunctions";
import {keyValueUpdateAction, prefixUpdateAction} from "./actions";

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
        <div>
            <Container>
                {!cases.isLoading ?
                    <Table onSelectedRowsChange={onSelectedRowsChange} data={cases.data} columns={columns} actions="" title={"Project" + id}/> : null}
                <Row className="mt-3">
                    <Col>
                        <EditCase dispatch={props.dispatch} state={props.state} prefix={prefix}/>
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