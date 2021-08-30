import React, {useEffect, useState} from "react"
import {Col, ProgressBar} from "react-bootstrap";
import Row from "react-bootstrap/Row";
import DataTable from "react-data-table-component";
import Card from "react-bootstrap/Card";
import Form from "react-bootstrap/Form";
import {Bar, CartesianGrid, ComposedChart, Tooltip, XAxis, YAxis} from "recharts";
import Button from "react-bootstrap/Button";
import MonteCarloSetupModal from "./MonteCarloSetupModal";
import CommercialRatingManagerModal from "./CommercialRatingManagerModal";

function ProjectRatingTab(props) {
    const [showCommercialRating, setShowCommercialRating] = useState(false);
    const handleCommercialRatingClose = () => {
        setShowCommercialRating(false)
    }
    const handleCommercialRatingShow = () => {
        setShowCommercialRating(true)
    };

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
                              onChange={() => {
                                  console.log("changed")
                              }}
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
                              onChange={() => {
                                  console.log("changed")
                              }}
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
                              onChange={() => {
                                  console.log("changed")
                              }}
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
                              onChange={() => {
                                  console.log("changed")
                              }}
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
                              onChange={() => {
                                  console.log("changed")
                              }}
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
                              onChange={() => {
                                  console.log("changed")
                              }}
                              value={row.rating}
                              disabled=""
                              placeholder=""/>
            </div>
        },
    ];
    const projectVerticalData = [
        {
            name: 'Rating 1',
            pv: 100,
        },
        {
            name: 'Rating 2',
            pv: 1,
        },
        {
            name: 'Rating 3',
            pv: 1,
        },
        {
            name: 'Rating 4',
            pv: 1,
        },
        {
            name: 'Rating 5',
            pv: 100,
        },
        {
            name: 'Rating 6',
            pv: 56,
        },
        {
            name: 'Rating 7',
            pv: 3.9,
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

    let commercialRatingColumns = [
        {
            name: 'n',
            selector: 'n',
        },
        {
            name: 'n dw',
            selector: 'ndw',
        },
        {
            name: 'n flo',
            selector: 'nflo',
        },
        {
            name: 'country',
            selector: 'country',
        },
        {
            name: 'Build. Type',
            selector: 'buildType',
        },
        {
            name: 'Year',
            selector: 'year',
        },
        {
            name: '',
            selector: 'none',
        },
        {
            name: 'Churn',
            selector: 'churn',
        },
        {
            name: 'Default',
            selector: 'default',
        },
    ];
    const commercialRatingData = [
        {
            n: 1,
            ndw: '2.',
            nflo: '1.',
            country: 'Italy',
            city: 'Roma',
            buildType: 'apartment',
            year: '1991-2005',
            none: '115.',
            churn: '0.',
            default: '0.'
        },
        {
            n: 2,
            ndw: '5.',
            nflo: '8.',
            country: 'Italy',
            city: 'Torino',
            buildType: 'multistorey',
            year: '>2005',
            none: '90.',
            churn: '11.',
            default: '8.'
        },
        {
            n: 3,
            ndw: '6.',
            nflo: '1.',
            country: 'Italy',
            city: 'Milano',
            buildType: 'detached house',
            year: '1946-1960',
            none: '125.',
            churn: '0.',
            default: '0.'
        }
        ]
    return (
        <div>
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
            <Row>
                <Col sm="12" className="mt-3 d-flex">
                    <Card className="w-100">
                        <Card.Body className="p-10">
                            <Button className="rb-button rb-purple-button mr-3"  onClick={handleCommercialRatingShow}>Commercial Rating Manager</Button>
                            For values less than the minimum value the rating is 0 and for values larger than max value
                            rating is 100</Card.Body>
                    </Card>
                </Col>
                {
                    showCommercialRating ? <CommercialRatingManagerModal handleClose={handleCommercialRatingClose} columns={commercialRatingColumns} data={commercialRatingData} styles={styles}/> : null
                }
            </Row>
            <Row>

                <Col sm="6">
                    <Card className="w-85 mt-3">
                        <Card.Header className="graph-header">Ratings</Card.Header>
                        <Card.Body>
                            <ComposedChart
                                layout="vertical"
                                width={400}
                                height={320}
                                data={projectVerticalData}
                                margin={{
                                    bottom: -30
                                }}

                            >
                                <CartesianGrid/>
                                <XAxis type="number" tick={false}/>
                                <YAxis width={0} dataKey="name" type="category" scale="band" tick={false}/>
                                <Tooltip/>
                                <Bar dataKey="pv" fill="#8884d8"/>
                            </ComposedChart>
                        </Card.Body>
                    </Card>
                    <Button className="mt-3 rb-button rb-purple-button">Update</Button>
                </Col>
                <Col sm="6">
                    <Row className="mt-3">
                        <Col sm="6">
                            <div className="progressbar-title-1"> Project Score #1</div>
                        </Col>
                        <Col sm="6">
                            <div className="progressbar-title-2"> Project Score #2</div>
                        </Col>
                    </Row>
                    <div>

                        <Card className="w-68 rotate-reverse-vertically"
                              style={{marginTop: "166px", marginLeft: "-48px"}}>
                            <Card.Body>
                                <ProgressBar now={40}/>
                            </Card.Body>
                        </Card>
                    </div>
                    <div>

                        <Card className="w-68 rotate-reverse-vertically "
                              style={{marginTop: "-58px", marginLeft: "128px"}}>
                            <Card.Body>
                                <ProgressBar now={40}/>
                            </Card.Body>
                        </Card>
                    </div>
                    <Row style={{marginTop: "170px"}}>
                        <Col sm="6">
                            <div style={{marginLeft: "97px"}}>
                                <Form.Control className="progress-bar-input input-style" size="sm" type="text"
                                              onChange={() => {
                                                  console.log("changed")
                                              }}
                                              value="24.85"
                                              disabled=""
                                              placeholder=""/>
                                <div className="mt-1 small-text-13 important-text" style={{marginLeft: "7px"}}>(0...100)
                                </div>
                            </div>


                        </Col>
                        <Col sm="6">
                            <Form.Control className="progress-bar-input input-style" size="sm" type="text"
                                          onChange={() => {
                                              console.log("changed")
                                          }}
                                          value="0.00"
                                          disabled=""
                                          placeholder=""/>
                            <div className="mt-1 small-text-13 important-text" style={{marginLeft: "7px"}}>(0...100)
                            </div>
                        </Col>
                    </Row>
                </Col>
            </Row>

        </div>
    )
}

export default ProjectRatingTab