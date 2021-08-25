import Table from "./Table";
import {cases_table_columns} from "./tables_columns";
import {tableStyles} from "./common_styles";
import React, {useEffect} from "react";
import {
    addCase, deleteCase,
    deselectAllCases,
    editCase,
    fetchCases,
    loadDefaultInput,
    updateSelectedCases,
    validateCase
} from "./Services/Case";
import _ from "lodash";
import Button from "react-bootstrap/Button";
import {keyValueUpdateAction} from "./actions";
import {getErrorsHTML} from "./commonFunctions";
import withReactContent from "sweetalert2-react-content";
import Swal from "sweetalert2";
import {fetchConsumptionData} from "./CoreFunctions";

function CasesTable(props) {
    const MySwal = withReactContent(Swal)

    const prefix = props.prefix + "CasesTable_"
    const dispatch = props.dispatch
    const state = props.state
    const temporaryCase = state["Project_EditCase_temporaryCase"]
    const caseInfoConstants = state["Project_EditCase_caseInfoConstants"]
    const disabled = state[prefix + "disabled"]
    const cases = {
        ...state[prefix + "cases"], data: state[prefix + "cases"].data.map((c, i) => {
            return {...c, table_index: i + 1}
        })
    }
    const inputsDisabled = cases.selected.length !== 1;

    useEffect(() => {
        if (dispatch) fetchCases(props.project_id, dispatch, prefix)
    }, [props.project_id, dispatch, prefix])

    useEffect(() => {
        if (props.disableUI) return;
        dispatch(keyValueUpdateAction(prefix + "disabled",
            cases.selected.length === 1 && !_.isEqual(cases.selected[0].common_params, temporaryCase)))
    }, [cases.selected, dispatch, prefix, temporaryCase])

    function onSelectedRowsChange(o) {
        if (o.selectedCount === 0) {
            loadDefaultInput(caseInfoConstants, dispatch)
        }
        updateSelectedCases(dispatch, o.selectedCount, o.selectedRows, prefix)
        let case_ids
        if (o.selectedCount > 0) {
            case_ids = o.selectedRows.map(row => row.id)
        } else {
            case_ids = null
        }

        return fetchConsumptionData(dispatch, props.project_id, case_ids)
    }

    function addEmptyCase() {
        addCase(props.project_id).then(r => {
            if (r.status === 201) {
                updateSelectedCases(dispatch, cases.selectedCount + 1, cases.selected.concat(r.data), prefix)
                dispatch(keyValueUpdateAction(prefix + "lastAddedCaseID", r.data.id))
            }
        }).then(() => fetchCases(props.project_id, dispatch, prefix))
    }

    function onClickSave(e = null) {
        const errors = validateCase(temporaryCase)
        const caseToEdit = cases.selected[0];

        const heating_current = state["Project_EquipmentSetup_heating_current"]
        const heating_planned = state["Project_EquipmentSetup_heating_planned"]
        const dhw_current = state["Project_EquipmentSetup_dhw_current"];
        const dhw_planned = state["Project_EquipmentSetup_dhw_planned"];
        const envelope_current = state["Project_EquipmentSetup_envelope_current"]
        const envelope_planned = state["Project_EquipmentSetup_envelope_planned"]

        const envelope_default_flag = state["Project_EquipmentSetup_envelope_default"]

        if (Object.keys(errors).length === 0) {
            dispatch(keyValueUpdateAction("Project_EditCase_validationErrors", {}))
            const current = {
                ...heating_current,
                ...dhw_current,
                ...envelope_current,
                window_flag: envelope_default_flag,
            }
            const planned = {
                ...heating_planned,
                ...dhw_planned,
                ...envelope_planned,
                window_flag: envelope_default_flag,
            }
            editCase(caseToEdit.id, caseToEdit.project_id, temporaryCase, current, planned).then(r => {
                if (r.status !== 200) {
                    MySwal.fire({
                        title: "Errors occurred!",
                        html: getErrorsHTML(r.data)
                    })
                } else {
                    fetchCases(caseToEdit.project_id, dispatch, prefix)
                        .then(() => {
                            deselectAllCases(dispatch, prefix)
                            loadDefaultInput(caseInfoConstants, dispatch)
                            dispatch(keyValueUpdateAction(prefix + "lastAddedCaseID", null))
                        }).then(() => fetchConsumptionData(dispatch, props.project_id))
                }
            })
        } else {
            dispatch(keyValueUpdateAction("Project_EditCase_validationErrors", errors))
        }
    }

    function onClickCancel(e = null) {
        const caseToEdit = cases.selected[0];
        deselectAllCases(dispatch, prefix)
        loadDefaultInput(caseInfoConstants, dispatch)
        const lastAddedCaseID = state[prefix + "lastAddedCaseID"];
        if (lastAddedCaseID) {
            deleteCase(lastAddedCaseID).then(r => {
                dispatch(keyValueUpdateAction(prefix + "lastAddedCaseID", null))
                dispatch(keyValueUpdateAction("Project_EditCase_validationErrors", {}))
                fetchCases(caseToEdit.project_id, dispatch, prefix)
            })
        }
    }

    const actions = (
        props.disableUI ? null : <div style={{zIndex: 1000}}>
            {!inputsDisabled ?
                <Button onClick={onClickSave} style={{zIndex: 1000}}
                        className="rb-button rb-green-button mr-3">&nbsp;&nbsp;Save&nbsp;&nbsp;</Button> : null}
            {!inputsDisabled ?
                <Button onClick={onClickCancel} style={{zIndex: 1000}}
                        className="rb-button rb-red-button">Cancel</Button> : null}
            {cases.selected.length === 0 ?
                <Button variant="primary" size="sm" className="rb-button rb-green-button" onClick={addEmptyCase}
                        style={{zIndex: 1000}}>Add
                    Case</Button> : null}
        </div>
    );

    return <Table
        disabled={disabled}
        onSelectedRowsChange={onSelectedRowsChange}
        data={cases.data}
        columns={cases_table_columns}
        actions={actions}
        title={""}
        customStyles={tableStyles}
        selectableRowSelected={r => cases.selected.filter(c => c.id === r.id).length > 0}
        selectableRows={true}
        selectableRowsOnClick={true}
        theme="solarized"
        fixedHeader={true}
        fixedHeaderScrollHeight={"30vh"}
    />
}

export default CasesTable