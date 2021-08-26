import React, {useEffect, useState} from "react"
import {Col} from "react-bootstrap";
import Row from "react-bootstrap/Row";
import DataTable from "react-data-table-component";
import Card from "react-bootstrap/Card";
import Form from "react-bootstrap/Form";

function ProjectRatingTab(props) {
    const projectRatingValues = [
        {
            weight: 2,
            dimension: "Engineering",
            parameter: "Energy Savings %",
            min: 5,
            max: 60,
            expVal: 63.9,
            cb95: "n/a",
            rating: 100.0
        },
        {
            weight: 5,
            dimension: "Financial",
            parameter: "NPV €",
            min: 0,
            max: 10000,
            expVal: -82391.0,
            cb95: "n/a",
            rating: 0
        },
        {
            weight: 1,
            dimension: "Financial",
            parameter: "IRR %",
            min: 7,
            max: 15,
            expVal: -1.3,
            cb95: "n/a",
            rating: 0
        },
        {
            weight: 1,
            dimension: "Financial",
            parameter: "Disc. Payback yrs.",
            min: 20,
            max: 7,
            expVal: 36.8,
            cb95: "n/a",
            rating: 0
        },
        {
            weight: 1,
            dimension: "Financial",
            parameter: "loss risk %",
            min: 10,
            max: 0,
            expVal: 0,
            cb95: "",
            rating: 100
        },
        {
            weight: 1,
            dimension: "Commercial",
            parameter: "Churn Rate %",
            min: 15,
            max: 0,
            expVal: 6.6,
            cb95: 8.5,
            rating: 56
        },
        {
            weight: 1,
            dimension: "Commercial",
            parameter: "Default Rate %",
            min: 5,
            max: 0,
            expVal: 4.8,
            cb95: 9.8,
            rating: 3.9
        },

    ]
    let projectRating = [
        {
            name: 'Weight',
            selector: 'weight',
            cell: row => <div className="mt-1 mb-1">
                <Form.Control className="input-style" size="sm" type="text"
                              onChange=""
                              value={row.weight}
                              disabled=""
                              placeholder=""/>
            </div>
        },
        {
            name: 'Dimension',
            selector: 'dimension',
        },
        {
            name: 'Parameter',
            selector: 'parameter',
        },
        {
            name: 'Min (0)',
            selector: 'min',
            cell: row => <div className="mt-1 mb-1">
                <Form.Control className="input-style" size="sm" type="text"
                              onChange=""
                              value={row.min}
                              disabled=""
                              placeholder=""/>
            </div>

        },
        {
            name: 'Max (100)',
            selector: 'max',
            cell: row => <div className="mt-1 mb-1">
                <Form.Control className="input-style" size="sm" type="text"
                              onChange=""
                              value={row.max}
                              disabled=""
                              placeholder=""/>
            </div>
        },
        {
            name: 'exp. val',
            selector: 'expVal',
            cell: row => <div className="mt-1 mb-1">
                <Form.Control className="input-style" size="sm" type="text"
                              onChange=""
                              value={row.expVal}
                              disabled=""
                              placeholder=""/>
            </div>

        },
        {
            name: '95% c.b.',
            selector: 'cb95',
            cell: row => <div className="mt-1 mb-1">
                <Form.Control className="input-style" size="sm" type="text"
                              onChange=""
                              value={row.cb95}
                              disabled=""
                              placeholder=""/>
            </div>
        },
        {
            name: 'Rating (0...100)',
            selector: 'rating',
            cell: row => <div className="mt-1 mb-1">
                <Form.Control className="input-style" size="sm" type="text"
                              onChange=""
                              value={row.rating}
                              disabled=""
                              placeholder=""/>
            </div>
        },
    ];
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
    return (
        <Row>
            <Col sm="12">
                <Card className="mt-4">
                    <DataTable
                        data={projectRatingValues}
                        columns={projectRating}
                        customStyles={styles}
                        noHeader={true}
                        conditionalRowStyles={props.conditionalRowStyles}
                    />
                </Card>
            </Col>

        </Row>
    )
}

export default ProjectRatingTab