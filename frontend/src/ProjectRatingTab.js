import React, {useEffect, useState} from "react"
import {Col, ProgressBar} from "react-bootstrap";
import Row from "react-bootstrap/Row";
import DataTable from "react-data-table-component";
import Card from "react-bootstrap/Card";
import Form from "react-bootstrap/Form";
import {Bar, CartesianGrid, ComposedChart, Tooltip, XAxis, YAxis} from "recharts";
import Button from "react-bootstrap/Button";
import {conditionalRowStyles} from "./common_styles";
import {getPropsAreEqualFunction, safeN} from "./commonFunctions";
import CommercialRatingManagerModal from "./CommercialRatingManagerModal";
import {keyValueUpdateAction, prefixUpdateAction} from "./actions";
import {fetchMonteCarloData, fetchRatingData} from "./CoreFunctions";
import {editProjectParams} from "./Services/Project";
import {Project_EngineeringAnalysis_monteCarloLabel, ProjectRating_updateLabel_default} from "./defaultState";

function getVarsFromState(state, prefix) {
    return {
        table: state[prefix + "table"],
        data: state[prefix + "data"],
        updateLabel: state[prefix + "updateLabel"],
        cases: state["Project_cases"]
    }
}

function getPrefix(prefix = null) {
    return "ProjectRating_"
}

const Field = ({type, row, onChange}) => {
    return (
        <div className="mt-1 mb-1">
            <Form.Control autofocus className="input-style" size="sm" type="text"
                          onChange={onChange}
                          value={row[type]}
                          name={row.id}
                          id={type + row.id}
                          placeholder=""/>
        </div>
    )
};

function getColumns() {

}

const ProjectRatingTab = React.memo(function (props) {
    const prefix = getPrefix()
    const dispatch = props.dispatch
    const state = getVarsFromState(props.state, prefix)
    const {data, params, updateLabel} = state
    const selected_cases_ids = state["cases"].selected.map(c => c.id)

    const [showCommercialRating, setShowCommercialRating] = useState(false);
    const handleCommercialRatingClose = () => setShowCommercialRating(false)
    const handleCommercialRatingShow = () => setShowCommercialRating(true)
    const setUpdateLabel = l => dispatch(keyValueUpdateAction(prefix + "updateLabel", l))

    const setParam = (key, value, name, id) => {
        value = safeN(value)
        name = safeN(name)
        let newTable = JSON.parse(JSON.stringify(params))
        newTable.data.forEach(r => {
            if (r.id === name) {
                r[key] = value;
            }
        })
        dispatch(prefixUpdateAction(prefix + "table", newTable))
        setFocus(id)
    }

    const setFocus = id => setTimeout(() => document.getElementById(id).focus());

    const ratingTableData = [
            {
                id: 1,
                weight: 1000,
                dimension: "Engineering",
                parameter: "Energy Savings %",
                min: 5,
                max: 60,
                expVal: 63.9,
                cb95: "n/a",
                rating: 100
            },
            {
                id: 2,
                weight: 5,
                dimension: "Financial",
                parameter: "NPV €",
                min: 0,
                max: 10000,
                expVal: -82391,
                cb95: "n/a",
                rating: 0
            },
            {
                id: 3,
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
                id: 4,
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
                id: 5,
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
                id: 6,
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
                id: 7,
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
                return <Field type="weight" row={row} onChange={(e) => {
                    setParam("weight", e.target.value, e.target.name, e.target.id)
                }}/>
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
            cell: row => {
                return <Field type="min" row={row} onChange={(e) => {
                    setParam("min", e.target.value, e.target.name, e.target.id)
                }}/>
            }

        },
        {
            name: 'Max (100)',
            selector: 'max',
            cell: row => {
                return <Field type="max" row={row} onChange={(e) => {
                    setParam("max", e.target.value, e.target.name, e.target.id)
                }}/>
            }
        },
        {
            name: 'exp. val',
            selector: 'expVal',
            cell: row => <div className="mt-1 mb-1">
                <Form.Control className="input-style readOnly" size="sm" type="text"
                              value={row.expVal}
                              disabled=""
                              placeholder="" readOnly={true}/>
            </div>

        },
        {
            name: '95% c.b.',
            selector: 'cb95',
            cell: row => <div className="mt-1 mb-1">
                <Form.Control className="input-style readOnly" size="sm" type="text"
                              value={row.cb95}
                              disabled=""
                              placeholder="" readOnly={true}/>
            </div>
        },
        {
            name: 'Rating (0...100)',
            selector: 'rating',
            cell: row => <div className="mt-1 mb-1">
                <Form.Control className="input-style readOnly" size="sm" type="text"
                              value={row.rating}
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

    function update() {
        setUpdateLabel("Updating...")
        return fetchRatingData(dispatch, props.project_id, selected_cases_ids)
            .then(r => setUpdateLabel(ProjectRating_updateLabel_default))
    }

    return (
        <div>
            <Row>
                <Col sm="12">
                    <Card className="mt-4">
                        <DataTable
                            data={ratingTableData}
                            columns={projectRating}
                            customStyles={styles}
                            noHeader={true}
                            conditionalRowStyles={conditionalRowStyles}
                        />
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
                    <Button className="mt-3 rb-button rb-purple-button" onClick={update}>Update</Button>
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