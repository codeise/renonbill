import React, {useCallback, useEffect, useState} from "react"
import {Col, ProgressBar} from "react-bootstrap";
import Row from "react-bootstrap/Row";
import DataTable from "react-data-table-component";
import Card from "react-bootstrap/Card";
import Form from "react-bootstrap/Form";
import {Bar, CartesianGrid, ComposedChart, Tooltip, XAxis, YAxis} from "recharts";
import Button from "react-bootstrap/Button";
import {conditionalRowStyles, project_styles} from "./common_styles";
import {getPropsAreEqualFunction} from "./commonFunctions";
import CommercialRatingManagerModal from "./CommercialRatingManagerModal";
import {keyValueUpdateAction, prefixUpdateAction} from "./actions";
import {fetchRatingData} from "./CoreFunctions";
import {editProjectParams, validateRatingParams} from "./Services/Project";
import {default_project_rating_params, ProjectRating_updateLabel_default} from "./defaultState";
import TextInputControl from "./TextInputControl";
import withReactContent from "sweetalert2-react-content";
import Swal from "sweetalert2";
import CasesTable from "./CasesTable";
import _ from "lodash"

function getVarsFromState(state, prefix) {
    return {
        params: state[prefix + "params"],
        project_params: state["Project_params"],
        data: state[prefix + "data"],
        updateLabel: state[prefix + "updateLabel"],
        cases: state["Project_CasesTable_cases"]
    }
}

function getPrefix(prefix = null) {
    return "ProjectRating_"
}

const Field = ({type, row, prefix, dispatch, min = null, max = null}) => {
    let form_control_props = {
        className: "input-style",
        is_integer_input: false,
        step: 0.01,
        onValChange: (v, id) => {
            dispatch(prefixUpdateAction(prefix + "params", {[id]: v}))
            setTimeout(() => document.getElementById(id).focus())
        },
        onFocus: (e) => {
            /* console.log(e);*/
        },
        onKeyDown: (e) => {
            if (e.which === 8) {
                // console.log("delete")
                /* e.target.selectionStart = e.target.selectionStart - 1;
                 console.log("after delete" + e.target.selectionStart)*/
            }
            // console.log(e.target.selectionStart)
        },
        value: row[type],
        name: row.id,
        id: type + '_' + row.id,
        key: type + '_' + row.id,
        placeholder: ""
    }
    if (min !== null) form_control_props["min"] = min
    if (max !== null) form_control_props["max"] = max
    return (
        <div className="mt-1 mb-1">
            <TextInputControl {...form_control_props}/>
        </div>
    )
};

const Graphs = React.memo(function (props) {
    const prefix = getPrefix()
    const state = getVarsFromState(props.state, prefix)
    const {data} = state
    const pub_rating_bar_graph = data["pub_rating_bar_graph"] ? data["pub_rating_bar_graph"].map((v, i) => {
        return {name: `Rating ${i}`, pv: v}
    }) : []
    const {pub_rating_score_1, pub_rating_score_2} = data

    return <Row>
        <Col sm="6">
            <Card className="w-85 mt-3">
                <Card.Header className="graph-header">Ratings</Card.Header>
                <Card.Body>
                    <ComposedChart
                        layout="vertical"
                        width={400}
                        height={320}
                        data={pub_rating_bar_graph}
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
        </Col>
        <Col sm="6">
            <Card className="mt-3">
                <Card.Header className="graph-header">Project Score #1</Card.Header>
                <Card.Body>
                    <ProgressBar now={pub_rating_score_1 ?? 0} label={`${pub_rating_score_1 ?? 0}%`}/>
                    <Row className="mt-1">
                        <Col sm="6">
                            <div className="d-flex progress-bar-text-size">
                                <div className="mr-1 font-weight-500">min:</div>
                                <div className="progress-bar-numbers-color">0</div>
                            </div>
                        </Col>
                        <Col sm="6">
                            <div className="d-flex float-right progress-bar-text-size">
                                <div className="mr-1 font-weight-500">max:</div>
                                <div className="progress-bar-numbers-color">100</div>
                            </div>
                        </Col>
                    </Row>

                </Card.Body>
            </Card>
            <Card className="mt-3">
                <Card.Header className="graph-header">Project Score #2</Card.Header>
                <Card.Body>
                    <ProgressBar now={pub_rating_score_2 ?? 0} label={`${pub_rating_score_2 ?? 0}%`}/>
                    <Row className="mt-1">
                        <Col sm="6">
                            <div className="d-flex progress-bar-text-size">
                                <div className="mr-1 font-weight-500">min:</div>
                                <div className="progress-bar-numbers-color">0</div>
                            </div>
                        </Col>
                        <Col sm="6">
                            <div className="d-flex float-right progress-bar-text-size">
                                <div className="mr-1 font-weight-500">max:</div>
                                <div className="progress-bar-numbers-color">100</div>
                            </div>
                        </Col>
                    </Row>
                </Card.Body>
            </Card>
        </Col>
    </Row>
}, getPropsAreEqualFunction((state, prefix) => {
    return {data: state[prefix + "data"]}
}, getPrefix))

const ProjectRatingTab = React.memo(function (props) {
    const MySwal = withReactContent(Swal)
    const prefix = getPrefix()
    const dispatch = props.dispatch
    const project_id = props.project_id
    const state = getVarsFromState(props.state, prefix)
    const {data, params, project_params, updateLabel} = state
    const selected_cases_ids = state["cases"].selected.map(c => c.id)
    const pub_rating_print_values = data["pub_rating_print_values"] ?? []
    const [initialRun, setInitialRun] = useState(false)
    const setUpdateLabel = l => dispatch(keyValueUpdateAction(prefix + "updateLabel", l))

    useEffect(() => {
        if (project_params) {
            dispatch(prefixUpdateAction(prefix + "params", _.pick(project_params,
                Object.keys(default_project_rating_params))))

        }
    }, [dispatch, prefix, project_params])

    useEffect(() => {
        const errors = validateRatingParams(params)
        if (Object.keys(errors).length === 0 && !initialRun) {
            update()
            setInitialRun(true)
        }
    }, [params])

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
            cell: row => <Field type="weight" row={row} prefix={prefix} dispatch={dispatch} min={1} max={null}/>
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
                let field_props = {type: "min", row: row, prefix: prefix, dispatch: dispatch}
                if (row.id === "Esav") {
                    field_props["min"] = 0;
                    field_props["max"] = 100;
                } else if (row.id === "NPV") {
                    field_props["min"] = 0;
                } else if (row.id === "IRR") {
                    field_props["min"] = 0;
                    field_props["max"] = 100;
                } else {
                    field_props["min"] = 0;
                    field_props["max"] = 100;
                }
                return <Field {...field_props}/>
            }
        },
        {
            name: 'Max (100)',
            selector: 'max',
            cell: row => {
                let field_props = {type: "max", row: row, prefix: prefix, dispatch: dispatch}
                if (row.id === "Esav") {
                    field_props["min"] = 0;
                    field_props["max"] = 100;
                } else if (row.id === "NPV") {
                    field_props["min"] = 0;
                } else if (row.id === "IRR") {
                    field_props["min"] = 0;
                    field_props["max"] = 200;
                } else {
                    field_props["min"] = 0;
                    field_props["max"] = 100;
                }
                return <Field {...field_props}/>
            }
        },
        {
            name: 'exp. val',
            selector: 'expVal',
            cell: row => <div className="mt-1 mb-1">
                <Form.Control className="input-style readOnly" size="sm" type="text"
                              value={row.expVal}
                              disabled
                              placeholder="" readOnly={true}/>
            </div>

        },
        {
            name: '95% c.b.',
            selector: 'cb95',
            cell: row => {
                return <div className="mt-1 mb-1">
                    <Form.Control className="input-style readOnly" size="sm" type="text"
                                  value={parseFloat(row.cb95) === -1000000.0 ? NaN.toString() : row.cb95}
                                  disabled
                                  placeholder="" readOnly={true}/>
                </div>
            }
        },
        {
            name: 'Rating (0...100)',
            selector: 'rating',
            cell: row => <div className="mt-1 mb-1">
                <Form.Control className="input-style readOnly" size="sm" type="text"
                              value={row.rating}
                              disabled
                              placeholder="" readOnly={true}/>
            </div>
        },
    ];

    function update() {
        const errors = validateRatingParams(params)
        if (Object.keys(errors).length === 0) {
            dispatch(keyValueUpdateAction(prefix + "validationErrors", {}))
            setUpdateLabel("Updating...")
            return editProjectParams(project_id, {...project_params, ...params})
                .then(() => fetchRatingData(dispatch, project_id, selected_cases_ids)
                    .then(r => setUpdateLabel(ProjectRating_updateLabel_default)))
        } else {
            MySwal.fire({
                title: "Validation errors!",
                html: <div>
                    {
                        Object.keys(errors).map((key, index) => <p
                            key={index}>{key}: {errors[key]}</p>)
                    }
                </div>
            })
            dispatch(keyValueUpdateAction(prefix + "validationErrors", errors))
        }
    }

    return (
        <div>
            <CasesTable state={props.state} dispatch={dispatch} prefix={"Project_"}
                        project_id={project_id} disableUI={true}/>
            <Button className="mt-3 rb-button rb-purple-button" onClick={update}>{updateLabel}</Button>
            <Row>
                <Col sm="12">
                    <Card className="mt-4">
                        <DataTable
                            data={ratingData}
                            columns={ratingColumns}
                            customStyles={project_styles}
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
            </Row>
            <Graphs state={props.state}/>
        </div>
    )
}, getPropsAreEqualFunction(getVarsFromState, getPrefix))

export default ProjectRatingTab