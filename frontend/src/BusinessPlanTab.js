import React, {useEffect, useState} from "react"
import {Col} from "react-bootstrap";
import Row from "react-bootstrap/Row";
import DataTable from "react-data-table-component";
import Card from "react-bootstrap/Card";
import {createObjectByYears, getPropsAreEqualFunction, setCaretPosition} from "./commonFunctions";
import {conditionalRowStyles, project_styles} from "./common_styles";
import Slider from "@material-ui/core/Slider";
import Form from "react-bootstrap/Form";
import CasesTable from "./CasesTable";
import {createTheme, ThemeProvider} from '@material-ui/core/styles'
import {keyValueUpdateAction, prefixUpdateAction} from "./actions";
import {Field} from "./commonComponents";
import Button from "react-bootstrap/Button";
import {fetchNonEnergyData} from "./CoreFunctions";
import {
    NonEnergyBenefits_params_default,
    NonEnergyBenefits_updateLabel_default
} from "./defaultState";
import _ from 'lodash'
import {editCase, fetchCases, updateSelectedCases} from "./Services/Case";
import TextInputControl from "./TextInputControl";

function getVarsFromState(state, prefix) {
    return {
        project_cases: state["Project_CasesTable_cases"],
        cases: state[prefix + "CasesTable_cases"],
        cases_table_disabled: state[prefix + "CasesTable_disabled"],
        params: state[prefix + "params"],
        rnValues: state[prefix + "rnValues"],
        years: state[prefix + "years"],
    }
}

function getPrefix(prefix = null) {
    return "BusinessPlan_"
}

const theme = createTheme({direction: 'rtl'});


const BusinessPlanTab = React.memo(function (props) {
        const prefix = getPrefix()
        const state = getVarsFromState(props.state, prefix)
        const {params, years, rnValues} = state
        const {dispatch, project_id} = props
        const [currentFocus, setCurrentFocus] = useState(null)
        const {project_cases, cases, outputData, updateLabel} = state
        let selectedOutputData = {}
        let selectedCase = null
        if (cases.selected.length === 1) {
            selectedCase = cases.selected[0]
            selectedOutputData = outputData[selectedCase.id] ?? {}
        }
        const setYears = v => dispatch(keyValueUpdateAction(prefix + "years", v))
        const yearArr = Array(years).fill(2)

        const setUpdateLabel = l => dispatch(keyValueUpdateAction(prefix + "updateLabel", l))
        const inputsDisabled = !selectedCase

        useEffect(() => {
            if (currentFocus) {
                setCaretPosition(currentFocus.id, currentFocus.pos)
            }
        })

        useEffect(() => {
            dispatch(prefixUpdateAction(prefix + "CasesTable_cases", {...cases, data: project_cases.data}))
        }, [project_cases])

        useEffect(() => {
            if (selectedCase) {
                dispatch(prefixUpdateAction(prefix + "params", _.pick(selectedCase.common_params,
                    Object.keys(NonEnergyBenefits_params_default))))
            } else if (cases.selectedCount === 0) {
                dispatch(prefixUpdateAction(prefix + "params", NonEnergyBenefits_params_default))
            }
        }, [dispatch, prefix, cases])

        let BusinessPlanColumn = [{name: 'name', selector: 'name'}].concat(yearArr.map((c, i) => {
            return {
                name: 'year' + (i + 1),
                selector: 'year' + (i + 1),
            }
        }))

        const BusinessPlanData = [
            {
                id: 1,
                name: "RN",
                ...createObjectByYears(years, i => <TextInputControl value={rnValues["year" + i]}
                                                                     onValChange={(v, id) => dispatch(prefixUpdateAction(prefix + "rnValues", {["year" + i]: v}))}/>)

            },

        ]

        function update() {
        }

        return (
            <div>
                <Row>
                    <Col sm="2">
                        <Button className="equipment-modal-button rb-button rb-purple-button"
                                onClick="">Add years
                        </Button>
                    </Col>
                    <Col sm="3">
                        <TextInputControl min={1} value={state['years']} is_integer_input={true}
                                          onValChange={(v, id) => setYears(v)}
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
                        <Card className="mt-4">
                            <DataTable
                                data={BusinessPlanData}
                                columns={BusinessPlanColumn}
                                customStyles={project_styles}
                                noHeader={true}
                                conditionalRowStyles={conditionalRowStyles}
                                className="sliderTable"
                            />
                        </Card>
                    </Col>

                </Row>
            </div>
        )
    },
    getPropsAreEqualFunction(getVarsFromState, getPrefix)
)

export default BusinessPlanTab