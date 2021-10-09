import React, {useEffect, useState} from "react"
import {Col, ProgressBar} from "react-bootstrap";
import Row from "react-bootstrap/Row";
import DataTable from "react-data-table-component";
import Card from "react-bootstrap/Card";
import Form from "react-bootstrap/Form";
import {Bar, CartesianGrid, ComposedChart, Tooltip, XAxis, YAxis} from "recharts";
import Button from "react-bootstrap/Button";
import {conditionalRowStyles} from "./common_styles";
import {getPropsAreEqualFunction} from "./commonFunctions";
import CommercialRatingManagerModal from "./CommercialRatingManagerModal";
import {prefixUpdateAction} from "./actions";

function getVarsFromState(state, prefix) {
    return {
        table: state[prefix + "table"],
    }
}

function getPrefix(prefix = null) {
    return "ProjectRating_"
}

const ProjectRatingTab = React.memo(function (props) {
    const prefix = getPrefix()
    const dispatch = props.dispatch
    const state = getVarsFromState(props.state, prefix)
    const table = state["table"]
    console.log("TABLE:", table)
    useEffect(() => {
        console.log("OKO")
    })


    const [showCommercialRating, setShowCommercialRating] = useState(false);
    const handleCommercialRatingClose = () => {
        setShowCommercialRating(false)
    }
    const handleCommercialRatingShow = () => {
        setShowCommercialRating(true)
    };
    const setParam = (key, value, id) => {
        let newTable = {data: [...table.data]};
        let keyIndex = key;
        newTable.data.forEach(r => {
            if (r.id == id) {
                r[keyIndex] = value;
            }
        })
        dispatch(prefixUpdateAction(prefix + "table", newTable))
        console.log(key, value, table)
    }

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
            cell: row => {
                return <div className="mt-1 mb-1">
                    <Form.Control className="input-style" size="sm" type="text"
                                  onChange={(e) => {
                                      setParam("weight", e.target.value, e.target.id)
                                  }}
                                  value={row.weight}
                                  id={row.id}
                                  placeholder=""/>
                </div>
            }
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
                              id={row.id}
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
                              id={row.id}
                              disabled=""
                              placeholder=""/>
            </div>
        },
        {
            name: 'exp. val',
            selector: 'expVal',
            cell: row => <div className="mt-1 mb-1">
                <Form.Control className="input-style readOnly" size="sm" type="text"
                              onChange={() => {
                                  console.log("changed")
                              }}
                              value={row.expVal}
                              id={row.id}
                              disabled=""
                              placeholder="" readOnly={true}/>
            </div>

        },
        {
            name: '95% c.b.',
            selector: 'cb95',
            cell: row => <div className="mt-1 mb-1">
                <Form.Control className="input-style readOnly" size="sm" type="text"
                              onChange={() => {
                                  console.log("changed")
                              }}
                              value={row.cb95}
                              id={row.id}
                              disabled=""
                              placeholder="" readOnly={true}/>
            </div>
        },
        {
            name: 'Rating (0...100)',
            selector: 'rating',
            cell: row => <div className="mt-1 mb-1">
                <Form.Control className="input-style readOnly" size="sm" type="text"
                              onChange={() => {
                                  console.log("changed")
                              }}
                              value={row.rating}
                              id={row.id}
                              disabled=""
                              placeholder="" readOnly={true}/>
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

    return (
        <div>
            <Row>
                <Col sm="12">
                    <Card className="mt-4">
                        <DataTable
                            data={table.data}
                            columns={projectRating}
                            customStyles={styles}
                            noHeader={true}
                            conditionalRowStyles={conditionalRowStyles}
                        />
                        <Form.Control className="input-style" size="sm" type="number"
                                      onChange={(e) => {
                                          console.log(e.target.value)
                                      }}
                                      placeholder=""/>
                        {/* <Form.Control size="sm" type="number" min={0} value={numberOfRuns}
                                      onChange={e => setNumberOfRuns(parseInt(e.target.value) || "")}
                                      placeholder="number of runs"/>*/}
                    </Card>
                </Col>
            </Row>
            <Row>
                <Col sm="12" className="mt-3 d-flex">
                    <Card className="w-100">
                        <Card.Body className="p-10">
                            For values less than the minimum value the rating is 0 and for values larger than max value
                            rating is 100
                        </Card.Body>
                    </Card>
                </Col>
                {
                    showCommercialRating ? <CommercialRatingManagerModal handleClose={handleCommercialRatingClose}
                                                                         styles={styles}/> : null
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
}, getPropsAreEqualFunction(getVarsFromState, getPrefix))

export default ProjectRatingTab