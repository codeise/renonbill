import React, {useEffect, useState} from "react"
import {Col} from "react-bootstrap";
import Row from "react-bootstrap/Row";
import Card from "react-bootstrap/Card";
import Swal from 'sweetalert2'
import {
    createObjectByYears,
    dispatchSetField,
    getCaretPosition,
    getPropsAreEqualFunction,
    setCaretPosition
} from "./commonFunctions";
import CasesTable from "./CasesTable";
import {
    arrayItemUpdateAction,
    arrayUpdateAction,
    keyValueUpdateAction,
} from "./actions";
import Button from "react-bootstrap/Button";
import TextInputControl from "./TextInputControl";
import BusinessPlanOutputModal from "./BusinessPlanOutputModal";
import {
    addBpCases,
    addInvestment,
    addInvestmentValue,
    addOperationalCostItem, BPDataTable, BPTextField,
    deleteUnusedCaseYears,
    deleteUnusedInvestments,
    deleteUnusedInvestmentYears, getBusinessPlanColumns,
    getConsiderationsOBRColumns, getCustomColumns, getInvestmentsByName,
    getOperationalCostsColumns,
    getOutputData,
    updateNrGsValues
} from "./Services/BusinessPlan";
import {editProjectParams} from "./Services/Project";
import {editCase, fetchBpCaseData, updateCaseData, updateSelectedCases} from "./Services/Case";
import withReactContent from "sweetalert2-react-content";
import AsyncSelect from "react-select/async";
import Form from "react-bootstrap/Form";

function getVarsFromState(state, prefix) {
    return {
        project_cases: state["Project_CasesTable_cases"],
        cases: state[prefix + "CasesTable_cases"],
        cases_table_disabled: state[prefix + "CasesTable_disabled"],
        nrGsValues: state[prefix + "nrGsValues"],
        investmentsRows: state[prefix + "investmentsRows"],
        investmentsValues: state[prefix + "investmentsValues"],
        operationalCostsRows: state[prefix + "operationalCostsRows"],
        operationalCostsValues: state[prefix + "operationalCostsValues"],
        percentageFinanced: state[prefix + "percentageFinanced"],
        financingRate: state[prefix + "financingRate"],
        financingDuration: state[prefix + "financingDuration"],
        projectParams: state["Project_params"],
        projectParamsBpYear: state["Project_params"].bp_year,
        bpYear: state[prefix + "bp_year"],
        investmentsID: state[prefix + "investmentsID"],
        ocID: state[prefix + "ocID"],
        outputData: state[prefix + "outputData"]
    }
}

function getPrefix(prefix = null) {
    return "BusinessPlan_"
}

const BusinessPlanTab = React.memo(function (props) {
        const MySwal = withReactContent(Swal)
        const prefix = getPrefix()
        const state = getVarsFromState(props.state, prefix)
        const {
            projectParams,
            nrGsValues,
            investmentsRows,
            investmentsValues,
            operationalCostsRows,
            operationalCostsValues,
            percentageFinanced,
            financingRate,
            financingDuration,
            projectParamsBpYear,
            bpYear,
        } = state
        const {dispatch, project_id} = props
        const {project_cases, cases, investmentsID, ocID} = state
        const [show, setShow] = useState(false);
        const [currentFocus, setCurrentFocus] = useState(null)
        const selected_case = cases.selected[0]
        const caseNrGsValues = selected_case ? (nrGsValues.find(elem => elem.case_id === selected_case.id) ?? []) : [];
        const inputsDisabled = cases.selected.length !== 1;
        const setYears = v => dispatch(keyValueUpdateAction(prefix + "bp_year", v))
        const handleShow = () => setShow(true)
        const handleClose = () => setShow(false)
        const setInvestmentsID = v => dispatch(keyValueUpdateAction(prefix + "investmentsID", v))
        const setOcID = v => dispatch(keyValueUpdateAction(prefix + "ocID", v))

        const ConsiderationOBRTextInput = ({id, value, min, max, label}) => {
            return <div className="d-flex"><TextInputControl min={min} max={max} value={value}
                                                             is_integer_input={false}
                                                             id={id}
                                                             onValChange={(v, elem_id) => {
                                                                 dispatch(keyValueUpdateAction(prefix + id, v))
                                                                 setCurrentFocus({
                                                                     id: elem_id,
                                                                     pos: getCaretPosition(document.getElementById(elem_id))
                                                                 })
                                                             }}/>
                <div className="mt-2 ml-2"> {label}</div>
            </div>
        }

        const considerationsOBRData = [
            {
                consideration: '% of investment financed by FI',
                value: <ConsiderationOBRTextInput id={"percentageFinanced"} value={percentageFinanced} min={0} max={100}
                                                  label={"%"}/>
            },
            {
                consideration: 'FI Financing rate',
                value: <ConsiderationOBRTextInput id={"financingRate"} value={financingRate} min={0} max={100} label={"%"}/>
            },
            {
                consideration: 'FI Financing duration',
                value: <ConsiderationOBRTextInput id={"financingDuration"} value={financingDuration} min={1}
                                                  label={"years"}/>
            }
        ]

        useEffect(() => {
            if (currentFocus) {
                setCaretPosition(currentFocus.id, currentFocus.pos)
            }
        })

        useEffect(() => {
            const newCases = {...cases, data: project_cases.data}
            dispatch(keyValueUpdateAction(prefix + "CasesTable_cases", newCases))
            fetchBpCaseData(dispatch).then(bp_data => updateNrGsValues(dispatch, nrGsValues, newCases.data, bp_data.data, projectParamsBpYear))
        }, [project_cases])

        useEffect(() => {
            dispatch(keyValueUpdateAction(prefix + "investmentsRows", investmentsValues.map((item, i) =>
                getCustomValue2ToCustomValue(i + 1, item)
            )))
        }, [projectParamsBpYear, investmentsValues])

        useEffect(() => {
            dispatch(keyValueUpdateAction(prefix + "operationalCostsRows", operationalCostsValues.map((item, i) => {
                    const id = i + 1;
                    return {
                        id: id,
                        name: <BPTextField dispatch={dispatch} prefix={prefix} id={id} key={"name"} _key={"name"}
                                           item={item} toUpdate={"operationalCostsValues"} elemID={"eName" + id}
                                           setFocus={setCurrentFocus}/>,
                        value: <TextInputControl key={i} value={item["value"]} id={"value" + id} min={0}
                                                 onValChange={(v, elem_id) => {
                                                     dispatch(arrayItemUpdateAction(prefix + "operationalCostsValues", id,
                                                         "value", v))
                                                     setCurrentFocus({
                                                         id: elem_id,
                                                         pos: getCaretPosition(document.getElementById(elem_id))
                                                     })
                                                 }}/>
                    }
                }
            )))
        }, [operationalCostsValues])

        const BPLabelTextbox = ({id, field_name, minVal, label}) => {
            return <label className="bp-textbox-label">
                {label}
                <TextInputControl id={id}
                                  value={selected_case ? selected_case.common_params[field_name] : ""}
                                  min={minVal}
                                  disabled={inputsDisabled}
                                  onValChange={v => {
                                      updateRenovationDataParam(field_name, v)
                                      setCurrentFocus({
                                          id: id,
                                          pos: getCaretPosition(document.getElementById(id))
                                      })
                                  }}/>
            </label>

        }

        function updateTableColumns() {
            return editProjectParams(dispatch, project_id, {
                ...projectParams,
                bp_year: bpYear
            }).then(() => {
                dispatchSetField(dispatch, "Project_params", "bp_year", bpYear)
                dispatch(keyValueUpdateAction(prefix + "investmentsValues", investmentsValues.map(item => {
                    return {
                        id: item.id,
                        name: item.name,
                        ...createObjectByYears(bpYear, i => item["year" + i] ?? 0)
                    }
                })))
                nrGsValues.map(item => {
                    addNrGsYears("nrValues", item)
                    addNrGsYears("gsValues", item)
                })
            })
        }

        function addNrGsYears(state_name, item) {
            dispatch(arrayItemUpdateAction(prefix + "nrGsValues", item.case_id, state_name, {
                ...createObjectByYears(bpYear, i => item[state_name]["year" + i] ?? 0)
            }, "case_id"))
        }

        function getCustomValue2ToCustomValue(id, item) {
            return {
                id: id,
                name:
                    <div className='select-dropdown-w mt-2 mb-2'>
                        {<AsyncSelect
                            cacheOptions
                            defaultOptions
                            loadOptions={promiseOptions}
                            components={{
                                LoadingIndicator: null
                            }}
                            id={id + "name"}
                            prefix={prefix}
                            key={"name"}
                            inputValue={item ? item["name"] : ""}
                            onInputChange={(value, action) => {
                                if (action.action === "input-change") {
                                    dispatch(arrayItemUpdateAction(prefix + "investmentsValues", id,
                                        "name", value))
                                }
                            }}
                            menuPlacement={"top"}
                        />}
                    </div>,
                ...createObjectByYears(projectParamsBpYear, i =>
                    <TextInputControl key={i} value={item["year" + i]} id={id + "year" + i} min={0} is_integer_input={false}
                                      onValChange={(v, elem_id) => {
                                          dispatch(arrayItemUpdateAction(prefix + "investmentsValues", id,
                                              "year" + i, v))
                                          setCurrentFocus({
                                              id: elem_id,
                                              pos: getCaretPosition(document.getElementById(elem_id))
                                          })
                                      }}/>)
            }
        }

        function getBPDataElem(id, name, state_name, min, max, is_float) {
            return {
                id: id,
                name: name,
                ...createObjectByYears(projectParamsBpYear, i => <TextInputControl
                    value={caseNrGsValues[state_name] ? caseNrGsValues[state_name]["year" + i] : ""}
                    key={i}
                    id={name + i}
                    min={min}
                    max={max}
                    is_integer_input={is_float}
                    disabled={inputsDisabled}
                    onValChange={(v, id) => {
                        setCurrentFocus({
                            id: id,
                            pos: getCaretPosition(document.getElementById(id))
                        })
                        dispatch(arrayItemUpdateAction(prefix + "nrGsValues", caseNrGsValues["case_id"], state_name, {
                            ...caseNrGsValues[state_name],
                            ["year" + i]: v
                        }, "case_id"))
                    }}/>),

            }
        }

        function addInvestments(arr) {
            return arr.reduce((p, item) => {
                return p.then(() => addInvestment(dispatch, item.name))
            }, Promise.resolve())
        }

        function addOBRData() {
            return addOperationalCostItem(dispatch, project_id, considerationsOBRData[0].consideration, percentageFinanced)
                .then(() => addOperationalCostItem(dispatch, project_id, considerationsOBRData[1].consideration, financingRate))
                .then(() => addOperationalCostItem(dispatch, project_id, considerationsOBRData[2].consideration, financingDuration))
        }

        function addOperationalCostData() {
            return operationalCostsValues.reduce((p, item) => {
                return p.then(() => addOperationalCostItem(dispatch, project_id, item.name, item.value))
            }, Promise.resolve())
        }

        function addInvestmentValues() {
            return investmentsValues.reduce((a1, item) => {
                let i = 0;
                return a1.then(() => {
                    return Object.keys(item).reduce((a2, c) => {
                        let return_val = a2.then(() => {
                            let return_promise = Promise.resolve()
                            if (!(c === 'id' || c === 'name')) {
                                return_promise = addInvestmentValue(dispatch, parseInt(c.slice(4)), item[c], item.name, project_id)
                            }
                            return return_promise
                        })
                        i++;
                        return return_val
                    }, Promise.resolve())
                })
            }, Promise.resolve())
        }

        function updateRenovationDataParam(param_name, value) {
            const newSelectedCase = {
                ...selected_case,
                common_params: {...selected_case.common_params, [param_name]: value}
            }
            updateSelectedCases(dispatch, 1, [newSelectedCase],
                prefix + "CasesTable_cases")
            updateCaseData(dispatch, cases.data, newSelectedCase, prefix + "CasesTable_cases")
        }

        function calculate() {
            addInvestments(investmentsValues)
                .then(() => addInvestmentValues())
                .then(() => deleteUnusedInvestments(dispatch, investmentsValues, project_id))
                .then(() => deleteUnusedInvestmentYears(dispatch, project_id))
                .then(() => addBpCases(dispatch, bpYear, nrGsValues))
                .then(() => cases.data.reduce((p, item) => {
                    return p.then(() => deleteUnusedCaseYears(dispatch, item.id, projectParamsBpYear))
                }, Promise.resolve()))
                .then(() => addInvestments(operationalCostsValues).then(() => addOperationalCostData()))
                .then(() => addOBRData())
                .then(() => cases.data.reduce((p, case_data) => {
                    return p.then(() => editCase(dispatch, case_data.id, project_id, {
                        ...case_data.common_params,
                        on_bill_component: case_data.common_params.on_bill_component,
                        on_bill_scheme: case_data.common_params.on_bill_scheme,
                        energy_savings: case_data.common_params.energy_savings
                    }, case_data.current_params, case_data.planned_params))
                }, Promise.resolve()))
                .then(() => getOutputData(dispatch, prefix + "outputData", project_id, project_cases.data.map(c => c.id)).then(r => {
                        if (r.status === 400 && r.data["error"]) {
                            MySwal.fire({
                                title: "Calculation Failed!",
                                text: r.data["error"]
                            })
                        } else if (r.data) {
                            handleShow()
                        }
                    })
                )
        }

        const promiseOptions = (inputValue) => {
            return getInvestmentsByName(inputValue, dispatch, prefix + "searchedInvestmentsResult").then(r => {
                if (r.data) {
                    return r.data.map(e => {
                        return {
                            value: e.id,
                            label: e.name
                        }
                    })
                } else {
                    return []
                }
            })
        }

        return (
            <div>
                <div className="mb-5 mt-5 scroll-group container">
                    <Row className="border rounded-top pt-1 pb-1"
                         style={{backgroundColor: '#e6ebff', fontSize: "0.85em", fontWeight: "500"}}>
                        <Col>
                            <div style={{minWidth:"110px",maxWidth: "110px"}}>Investment name</div>
                        </Col>
                        <Col>
                            <div style={{minWidth: "70px"}}> year1</div>

                        </Col>
                        <Col>
                            <div style={{minWidth: "70px"}}> year2</div>

                        </Col>
                        <Col>
                            <div style={{minWidth: "70px"}}> year3</div>
                        </Col>
                        <Col>
                            <div style={{minWidth: "70px"}}> year4</div>
                        </Col>
                        <Col>
                            <div style={{minWidth: "70px"}}> year5</div>
                        </Col>
                        <Col>
                            <div style={{minWidth: "70px"}}> year6</div>
                        </Col>
                        <Col>
                            <div style={{minWidth: "70px"}}> year7</div>
                        </Col>
                        <Col>
                            <div style={{minWidth: "70px"}}> year8</div>
                        </Col>
                        <Col>
                            <div style={{minWidth: "70px"}}> year9</div>
                        </Col>
                        <Col>
                            <div style={{minWidth: "70px"}}> year10</div>
                        </Col>
                        <Col>
                            <div style={{minWidth: "70px"}}> year11</div>
                        </Col>
                        <Col>
                            <div style={{minWidth: "70px"}}> year12</div>
                        </Col>
                        <Col>
                            <div style={{minWidth: "70px"}}> year13</div>
                        </Col>

                    </Row>
                    <Row className="border pt-2 pb-2" style={{backgroundColor: '#ffffff'}}>
                        <Col>
                            <Form.Control
                                type={"text"}
                                size={"sm"}
                                onChange={() => console.log("test")}
                                style={{minWidth:"110px",maxWidth: "110px"}}
                            />
                        </Col>
                        <Col>
                            <Form.Control
                                type={"text"}
                                size={"sm"}
                                onChange={() => console.log("test")}
                                className="float-right"
                                style={{minWidth: "70px"}}
                            />
                        </Col>
                        <Col>
                            <Form.Control
                                type={"text"}
                                size={"sm"}
                                onChange={() => console.log("test")}
                                className="float-right"
                                style={{minWidth: "70px"}}
                            />
                        </Col>
                        <Col>
                            <Form.Control
                                type={"text"}
                                size={"sm"}
                                onChange={() => console.log("test")}
                                className="float-right"
                                style={{minWidth: "70px"}}
                            />
                        </Col>
                        <Col>
                            <Form.Control
                                type={"text"}
                                size={"sm"}
                                onChange={() => console.log("test")}
                                className="float-right"
                                style={{minWidth: "70px"}}
                            />
                        </Col>
                        <Col>
                            <Form.Control
                                type={"text"}
                                size={"sm"}
                                onChange={() => console.log("test")}
                                className="float-right"
                                style={{minWidth: "70px"}}
                            />
                        </Col>
                        <Col>
                            <Form.Control
                                type={"text"}
                                size={"sm"}
                                onChange={() => console.log("test")}
                                className="float-right"
                                style={{minWidth: "70px"}}
                            />
                        </Col>
                        <Col>
                            <Form.Control
                                type={"text"}
                                size={"sm"}
                                onChange={() => console.log("test")}
                                className="float-right"
                                style={{minWidth: "70px"}}
                            />
                        </Col>
                        <Col>
                            <Form.Control
                                type={"text"}
                                size={"sm"}
                                onChange={() => console.log("test")}
                                className="float-right"
                                style={{minWidth: "70px"}}
                            />
                        </Col>
                        <Col>
                            <Form.Control
                                type={"text"}
                                size={"sm"}
                                onChange={() => console.log("test")}
                                className="float-right"
                                style={{minWidth: "70px"}}
                            />
                        </Col>
                        <Col>
                            <Form.Control
                                type={"text"}
                                size={"sm"}
                                onChange={() => console.log("test")}
                                className="float-right"
                                style={{minWidth: "70px"}}
                            />
                        </Col>
                        <Col>
                            <Form.Control
                                type={"text"}
                                size={"sm"}
                                onChange={() => console.log("test")}
                                className="float-right"
                                style={{minWidth: "70px"}}
                            />
                        </Col>
                        <Col>
                            <Form.Control
                                type={"text"}
                                size={"sm"}
                                onChange={() => console.log("test")}
                                className="float-right"
                                style={{minWidth: "70px"}}
                            />
                        </Col>
                        <Col>
                            <Form.Control
                                type={"text"}
                                size={"sm"}
                                onChange={() => console.log("test")}
                                className="float-right"
                                style={{minWidth: "70px"}}
                            />
                        </Col>


                    </Row>
                </div>
                <Row>
                    <Col sm="2">
                        <Button className="bp-button-w rb-button rb-purple-button" onClick={updateTableColumns}>
                            Set number of years
                        </Button>
                    </Col>
                    <Col sm="2">
                        <TextInputControl min={1} value={bpYear} is_integer_input={true} id="numOfYears"
                                          onValChange={(v, id) => {
                                              setYears(v)
                                              setCurrentFocus({
                                                  id: id,
                                                  pos: getCaretPosition(document.getElementById(id))
                                              })
                                          }}
                                          placeholder="number of years"/>
                    </Col>
                </Row>
                <Row>
                    <Col sm="12">
                        <Card className="mt-4">
                            <CasesTable state={props.state} dispatch={dispatch} singular_selection={true}
                                        prefix={prefix} project_id={project_id} disableUI={true}/>
                        </Card>
                    </Col>

                    <Col sm="12">
                        <BPDataTable cardClassName='mt-4' columns={getBusinessPlanColumns(projectParamsBpYear)} data={[
                            getBPDataElem(1, "Number of Renovations", "nrValues", 0, undefined, false),
                            getBPDataElem(2, "Government Subsidy", "gsValues", 0, 100, true)
                        ]}/>
                    </Col>


                    <Col sm="12">
                        <Card className="mt-4 pl-3 pt-2 pb-2">
                            <Row>
                                <Col sm="4">
                                    <BPLabelTextbox id={prefix + "oc"} field_name={"on_bill_component"} minVal={0}
                                                    label={"Onbill Component:"}/>
                                </Col>
                                <Col sm="4">
                                    <BPLabelTextbox id={prefix + "os"} field_name={"on_bill_scheme"} minVal={1}
                                                    label={"Onbill Scheme: "}/>
                                </Col>
                                <Col sm="4">
                                    <BPLabelTextbox id={prefix + "es"} field_name={"energy_savings"} minVal={0}
                                                    label={"Energy Savings: "}/>
                                </Col>
                            </Row>
                        </Card>
                    </Col>
                    <Col sm="12" className="mt-3 mb-1">
                        <Button className="bp-button-w rb-button rb-purple-button float-right"
                                onClick={() => {
                                    dispatch(arrayUpdateAction(prefix + "investmentsValues", {
                                        id: investmentsID,
                                        name: "",
                                        ...createObjectByYears(projectParamsBpYear, i => 0)
                                    }))
                                    setInvestmentsID(investmentsID + 1);
                                }}>Add investment
                        </Button>
                    </Col>
                    <Col sm="12">
                        <BPDataTable columns={getCustomColumns(projectParamsBpYear)} data={investmentsRows}/>
                    </Col>
                    <Col sm="12" className="mt-3 mb-1">
                        <Button className="bp-button-w rb-button rb-purple-button float-right"
                                onClick={() => {
                                    dispatch(arrayUpdateAction(prefix + "operationalCostsValues", {
                                        id: ocID,
                                        name: "",
                                        value: 0
                                    }))
                                    setOcID(ocID + 1);
                                }}>Add operational cost
                        </Button>
                    </Col>
                    <Col sm="12" className="mt-2">
                        <BPDataTable columns={getOperationalCostsColumns()} data={operationalCostsRows}/>
                    </Col>
                    <Col sm="12" className="mt-2">
                        <BPDataTable columns={getConsiderationsOBRColumns()} data={considerationsOBRData}/>
                    </Col>
                    <Col sm="12" className="mt-2 mb-1">
                        <Button className="equipment-modal-button rb-button rb-purple-button float-right"
                                onClick={calculate}>Calculate</Button>
                    </Col>
                    <Col sm="12">
                        {show ? <BusinessPlanOutputModal state={props.state} handleClose={handleClose}/> : ""}
                    </Col>

                </Row>
            </div>
        )
    },
    getPropsAreEqualFunction(getVarsFromState, getPrefix)
)

export default BusinessPlanTab