import React, {useEffect} from "react"
import {Col} from "react-bootstrap";
import Row from "react-bootstrap/Row";
import DataTable from "react-data-table-component";
import Card from "react-bootstrap/Card";
import {getPropsAreEqualFunction} from "./commonFunctions";
import {conditionalRowStyles} from "./common_styles";
import Slider from "@material-ui/core/Slider";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import CasesTable from "./CasesTable";
import {makeStyles, createTheme, ThemeProvider} from '@material-ui/core/styles'
import {prefixUpdateAction} from "./actions";
import TextInputControl from "./TextInputControl";


function getVarsFromState(state, prefix) {
    return {
        project_cases: state["Project_CasesTable_cases"],
        cases: state["NonEnergyBenefits_CasesTable_cases"],
        params: state[prefix + "params"]
    }
}

function getPrefix(prefix = null) {
    return "NonEnergyBenefits_"
}

function onChangeSlider(dispatch, prefix, key, value) {
    /*   console.log(prefix)
       console.log(key)
       console.log(value)*/
    dispatch(prefixUpdateAction(prefix + "params", {[key]: parseInt(value)}))
}


const Field = ({type, row, prefix, dispatch, min = null, max = null}) => {
    let form_control_props = {
        className: "input-style",
        is_integer_input: true,
        onValChange: (v, id) => {
            dispatch(prefixUpdateAction(prefix + "params", {[id]: v}))
            setTimeout(() => document.getElementById(id).focus())
        },
        value: row[type],
        name: row.id,
        id: 'non_energy_benefit_' + type + '_' + row.id,
        key: 'non_energy_benefit_' + type + '_' + row.id,
        placeholder: ""
    }
    if (min !== null) form_control_props["min"] = min
    if (max !== null) form_control_props["max"] = max
    return (
        <div className="mt-1 mb-1">
            <TextInputControl {...form_control_props}/>
        </div>
    )
}
const NonEnergyBenefitsTab = React.memo(function (props) {
    const prefix = getPrefix()
    const state = getVarsFromState(props.state, prefix)
    const {params} = state
    const {dispatch, project_id} = props
    const {project_cases, cases} = state

    const theme = createTheme({
        direction: 'rtl',
    });

    useEffect(() => {
        dispatch(prefixUpdateAction(prefix + "CasesTable_cases", {...cases, data: project_cases.data}))
    }, [project_cases])

    let energyBenefitsColumn = [
        {
            name: 'Weight',
            selector: 'weight',
            cell: row => (row.weight !== '' ? (<div className="mt-1 mb-1">
                <Field type="weight" row={row} prefix={prefix} dispatch={dispatch} min={null} max={null}/>
            </div>) : ""),
            minWidth: "100px",
            maxWidth: "100px"
        },
        {
            name: 'Dimension to Evaluate',
            selector: 'dimToEval',
            minWidth: "350px",
            maxWidth: "350px",
            wrap: 'yes'
        },
        {
            name: '',
            selector: 'slide',
            cell: row => (row.slide !== '' ?
                (
                    <ThemeProvider theme={theme}>
                        <Slider
                            defaultValue={parseInt(row.slide)}
                            aria-labelledby="discrete-slider-restrict"
                            step={1}
                            min={0}
                            max={100}
                            valueLabelDisplay="auto"
                            marks={marks}
                            /*   track="inverted"*/
                            className="ml-3 mr-4"
                            /* valueLabelDisplay="on"*/
                            value={params['non_energy_benefit_rating' + row.id]}
                            id={'non_energy_benefit_rating_' + row.id}
                            key={'non_energy_benefit_rating_' + row.id}
                            onChange={e => {
                                let input_elem = e.target.getElementsByTagName('input')[0]
                                if (input_elem) {
                                    onChangeSlider(dispatch, prefix, e.target.id, input_elem.value)
                                    console.log(input_elem.value)
                                }
                            }}
                        />
                    </ThemeProvider>
                ) : "")
            ,
            style: {marginBottom: '7px', marginTop: '12px'}
        },
        {
            name: '',
            selector: 'textBox',
            cell: row => (row.textBox !== '' ? (<div className="mt-1 mb-1">
                <Form.Control className="input-style" size="sm" type="text"
                              onChange={() => {
                                  console.log("changed")
                              }}
                              value={row.textBox}
                              disabled=""
                              placeholder=""/>
            </div>) : ""),
            minWidth: "100px",
            maxWidth: "100px"
        },
    ];
    const energyBenefitsData = [
        {
            id: 1,
            weight: params['non_energy_benefit_weight_1'],
            dimToEval: 'Energy expenses represent an important part of household income',
            slide: params['non_energy_benefit_rating_1'],
            textBox: 5.1,
        },
        {
            id: 2,
            weight: params['non_energy_benefit_weight_2'],
            dimToEval: 'Market reflects higher prices for energy efficient buildings',
            slide: params['non_energy_benefit_rating_2'],
            textBox: 4.1,
        },
        {
            id: 3,
            weight: params['non_energy_benefit_weight_3'],
            dimToEval: 'Energy efficiency is promoted by mass media and in legislation',
            slide: params['non_energy_benefit_rating_3'],
            textBox: 2.9,
        },
        {
            id: 4,
            weight: params['non_energy_benefit_weight_4'],
            dimToEval: 'Energy price increases fast',
            slide: params['non_energy_benefit_rating_4'],
            textBox: 4.9,
        },
        {
            id: 5,
            weight: params['non_energy_benefit_weight_5'],
            dimToEval: 'Penalties/restrictions (e.g higher tax rate) are applied for non-energy efficient properties',
            slide: params['non_energy_benefit_rating_5'],
            textBox: 5.6,
        },
        {
            id: 6,
            weight: params['non_energy_benefit_weight_6'],
            dimToEval: 'The considered property achieves passive house standard',
            slide: params['non_energy_benefit_rating_6'],
            textBox: 8.7,
        },
        {
            id: 7,
            weight: params['non_energy_benefit_weight_7'],
            dimToEval: 'The increase in comfort of the energy efficient property is relevant',
            slide: params['non_energy_benefit_rating_7'],
            textBox: 9.7,
        }
    ]
    let resultsColumn = [
        {
            name: '',
            selector: 'type',
        },
        {
            name: 'selected',
            selector: 'selected',
            cell: row => <div className="mt-1 mb-1 d-flex">
                <Form.Control className="input-style" size="sm" type="text"
                              onChange={() => {
                                  console.log("changed")
                              }}
                              value={row.selected}
                              disabled=""
                              placeholder=""/>
                <div className="mt-2 ml-3">€</div>
            </div>
        },
        {
            name: 'all',
            selector: 'all',
            cell: row => <div className="mt-1 mb-1 d-flex">
                <Form.Control className="input-style" size="sm" type="text"
                              onChange={() => {
                                  console.log("changed")
                              }}
                              value={row.all}
                              disabled=""
                              placeholder=""/>
                <div className="mt-2 ml-3">€</div>
            </div>
        },
        {
            name: 'Score (0...100)',
            selector: 'score',
            cell: row => (row.score !== '' ? (<div className="mt-1 mb-1">
                <Form.Control className="input-style" size="sm" type="text"
                              onChange={() => {
                                  console.log("changed")
                              }}
                              value={row.score}
                              disabled=""
                              placeholder=""/>
            </div>) : ""),
        },
        {
            name: 'Total Score (0...100)',
            selector: 'totalScore',
            cell: row => (row.totalScore !== '' ? (<div className="mt-1 mb-1">
                <Form.Control className="input-style" size="sm" type="text"
                              onChange={() => {
                                  console.log("changed")
                              }}
                              value={row.totalScore}
                              disabled=""
                              placeholder=""/>
            </div>) : ""),
        },
    ]
    const resultData = [
        {
            type: 'investment cost',
            selected: 174366.1,
            all: 689153.5,
            score: 41,
            totalScore: 47.3
        },
        {
            type: 'non energy benefits',
            selected: 843157.7,
            all: 874999.8,
            score: '',
            totalScore: ''
        },
    ]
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
                /*   paddingLeft: '8px', // override the cell padding for data cells
                   paddingRight: '8px',*/
            },
        }
    };
    const marks = [
        {
            value: 100,
            label: '100',

        },
        {
            value: 75,
            label: '75 High',
        },
        {
            value: 50,
            label: '50 Medium',
        },
        {
            value: 25,
            label: '25 Low',
        },
        {
            value: 0,
            label: '0',
        },
    ];

    return (
        <div>
            <Row>
                <Col sm="12">
                    <Card className="mt-4">
                        <CasesTable state={props.state} dispatch={dispatch} singular_selection={true}
                                    prefix={prefix} project_id={project_id} disableUI={true}/>
                    </Card>
                </Col>
                <Col sm="12">
                    <Card className="mt-4">
                        <DataTable
                            data={energyBenefitsData}
                            columns={energyBenefitsColumn}
                            customStyles={styles}
                            noHeader={true}
                            conditionalRowStyles={conditionalRowStyles}
                            className="sliderTable"
                        />
                    </Card>

                </Col>

                <Col sm="12">
                    <Card className="mt-4">
                        <DataTable
                            data={resultData}
                            columns={resultsColumn}
                            customStyles={styles}
                            noHeader={true}
                            conditionalRowStyles={conditionalRowStyles}
                        />
                    </Card>

                </Col>
            </Row>

        </div>
    )
}, getPropsAreEqualFunction(getVarsFromState, getPrefix))

export default NonEnergyBenefitsTab