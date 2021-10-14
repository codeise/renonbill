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
        params: state[prefix + "params"],
        data: state[prefix + "data"],
        updateLabel: state[prefix + "updateLabel"],
        cases: state["Project_cases"]
    }
}

function getPrefix(prefix = null) {
    return "ProjectRating_"
}

const Field = ({type, row, prefix, dispatch}) => {
    return (
        <div className="mt-1 mb-1">
            <Form.Control autoFocus className="input-style" size="sm" type="text"
                          onChange={e => {
                              dispatch(prefixUpdateAction(prefix + "params",
                                  {[e.target.id]: safeN(e.target.value)}))
                              setTimeout(() => document.getElementById(e.target.id).focus())
                          }}
                          value={row[type]}
                          name={row.id}
                          id={type + '_' + row.id}
                          key={type + '_' + row.id}
                          placeholder=""/>
        </div>
    )
};

const ProjectRatingTab = React.memo(function (props) {
    const prefix = getPrefix()
    const dispatch = props.dispatch
    const state = getVarsFromState(props.state, prefix)
    const {data, params, updateLabel} = state
    const selected_cases_ids = state["cases"].selected.map(c => c.id)
    const pub_rating_print_values = data["pub_rating_print_values"] ?? []

    const [showCommercialRating, setShowCommercialRating] = useState(false);
    const handleCommercialRatingClose = () => setShowCommercialRating(false)
    const handleCommercialRatingShow = () => setShowCommercialRating(true)
    const setUpdateLabel = l => dispatch(keyValueUpdateAction(prefix + "updateLabel", l))

    const ratingData = [
        {
            id: "Esav",
            weight: params["weight_Esav"],
            dimension: "Engineering",
            parameter: "Energy Savings %",
            min: params["min_Esav"],
            max: params["max_Esav"],
            expVal: pub_rating_print_values["exp_esav"],
            cb95: pub_rating_print_values["cb_esav"],
            rating: pub_rating_print_values["rating_esav"]
        },
        {
            id: "NPV",
            weight: params["weight_NPV"],
            dimension: "Financial",
            parameter: "NPV €",
            min: params["min_NPV"],
            max: params["max_NPV"],
            expVal: pub_rating_print_values["exp_npv"],
            cb95: pub_rating_print_values["cb_npv"],
            rating: pub_rating_print_values["rating_npv"]
        },
        {
            id: "IRR",
            weight: params["weight_IRR"],
            dimension: "Financial",
            parameter: "IRR %",
            min: params["min_IRR"],
            max: params["max_IRR"],
            expVal: pub_rating_print_values["exp_irr"],
            cb95: pub_rating_print_values["cb_irr"],
            rating: pub_rating_print_values["rating_irr"]
        },
        {
            id: "Dpayback",
            weight: params["weight_Dpayback"],
            dimension: "Financial",
            parameter: "Disc. Payback yrs.",
            min: params["min_Dpayback"],
            max: params["max_Dpayback"],
            expVal: pub_rating_print_values["exp_d_payback"],
            cb95: pub_rating_print_values["cb_d_payback"],
            rating: pub_rating_print_values["rating_d_payback"]
        },
        {
            id: "loss_risk",
            weight: params["weight_loss_risk"],
            dimension: "Financial",
            parameter: "loss risk %",
            min: params["min_loss_risk"],
            max: params["max_loss_risk"],
            expVal: pub_rating_print_values["exp_loss_risk"],
            cb95: pub_rating_print_values["cb_loss_risk"],
            rating: pub_rating_print_values["rating_loss_risk"]
        },
        {
            id: "churn_rate",
            weight: params["weight_churn_rate"],
            dimension: "Commercial",
            parameter: "Churn Rate %",
            min: params["min_churn_rate"],
            max: params["max_churn_rate"],
            expVal: pub_rating_print_values["exp_churn_rate"],
            cb95: pub_rating_print_values["cb_churn_rate"],
            rating: pub_rating_print_values["rating_churn_rate"]
        },
        {
            id: "default_rate",
            weight: params["weight_default_rate"],
            dimension: "Commercial",
            parameter: "Default Rate %",
            min: params["min_default_rate"],
            max: params["max_default_rate"],
            expVal: pub_rating_print_values["exp_default_rate"],
            cb95: pub_rating_print_values["cb_default_rate"],
            rating: pub_rating_print_values["rating_default_rate"]
        },
    ]
    let ratingColumns = [
        {
            name: 'Weight',
            selector: 'weight',
            cell: row => <Field type="weight" row={row} prefix={prefix} dispatch={dispatch}/>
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
            cell: row => <Field type="min" row={row} prefix={prefix} dispatch={dispatch}/>
        },
        {
            name: 'Max (100)',
            selector: 'max',
            cell: row => <Field type="max" row={row} prefix={prefix} dispatch={dispatch}/>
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
                            data={ratingData}
                            columns={ratingColumns}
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
                    <Button className="mt-3 rb-button rb-purple-button" onClick={update}>{updateLabel}</Button>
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