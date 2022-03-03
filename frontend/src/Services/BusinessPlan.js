import {createObjectByYears, fetch, getCaretPosition} from "../commonFunctions";
import {arrayItemUpdateAction, keyValueUpdateAction, prefixUpdateAction} from "../actions";
import {BASE_URL} from "../environment_vars";
import TextInputControl from "../TextInputControl";
import React from "react";
import _ from 'lodash'
import Form from "react-bootstrap/Form";

function addInvestment(dispatch, name) {
    return fetch(BASE_URL + 'api/add_investment/', "POST", dispatch, {name: name})
}

function addInvestmentValue(dispatch, year, value, name, project_id) {
    return fetch(BASE_URL + 'api/add_investment_value/', 'POST', dispatch, {
        year: year,
        value: value,
        name: name,
        project_id: project_id
    })
}

function deleteUnusedInvestmentYears(dispatch, project_id) {
    return fetch(BASE_URL + 'api/delete_unused_investment_years/', 'POST', dispatch, {
        project_id: project_id
    })
}

function deleteUnusedInvestments(dispatch, investmentValues, project_id) {
    return fetch(BASE_URL + 'api/delete_unused_investments/', 'POST', dispatch, {
        investment_values: investmentValues,
        project_id: project_id
    })
}

function addBpCases(dispatch, year_count, nrGsValues) {
    return fetch(BASE_URL + 'api/add_bp_cases/', 'POST', dispatch, {
        year_count: year_count,
        nrGsValues: nrGsValues,
    })
}

function deleteUnusedCaseYears(dispatch, case_id, year) {
    return fetch(BASE_URL + 'api/delete_unused_case_years/', 'POST', dispatch, {
        case_id: case_id,
        year: year
    })
}

function addOperationalCostItem(dispatch, project_id, investment_name, value) {
    return fetch(BASE_URL + 'api/add_obr_item/', 'POST', dispatch, {
        project_id: project_id,
        investment_name: investment_name,
        value: value
    })
}

function updateNrGsValues(dispatch, nrGsValues, cases, cases_bp_data, dbYear) {
    dispatch(keyValueUpdateAction("BusinessPlan_nrGsValues", cases.map(item => {
        const bp_data = cases_bp_data.filter(elem => elem.case_id === item.id)
        let nr_values = {}
        let gs_values = {}
        let data_db_year
        bp_data.forEach(elem => {
            nr_values["year" + elem.year] = elem.renovation_count
            gs_values["year" + elem.year] = elem.government_subsidy
            data_db_year = elem.year

        })
        if (data_db_year - dbYear < 0) {
            [...Array(dbYear - data_db_year).keys()].map(i => {
                nr_values["year" + (data_db_year + (i + 1))] = 0
                gs_values["year" + (data_db_year + (i + 1))] = 0
            })
        }
        return {
            ...nrGsValues.find(elem => {
                return elem.id === item.id
            }),
            case_id: item.id,
            nrValues: nr_values,
            gsValues: gs_values,
        }
    })))
}

function getResultsData(data, bpYear) {
    return data.results.map((item, id) => {
        return {
            name: item.name,
            ...createObjectByYears(bpYear, i =>
                <TextInputControl key={i} value={item[i]} id={id + "year" + i} min={0}
                                  disabled={true}/>)
        }
    })
}

function getOnBillComponentsData(data, bpYear) {
    return data.on_bill_components.map((item, id) => {
        return {
            case_order: id + 1,
            ...createObjectByYears(bpYear, i =>
                <TextInputControl key={i} value={item[i]} id={id + "year" + i} min={0} is_integer_input={false}
                                  disabled={true}/>)
        }
    })
}

function getEnergySavingsGeneratedData(data, bpYear) {
    return data.energy_savings_generated.map((item, id) => {
        return {
            case_order: id + 1,
            ...createObjectByYears(bpYear, i =>
                <TextInputControl key={i} value={item[i]} id={id + "year" + i} min={0}
                                  disabled={true}/>)
        }
    })
}

function getInvestmentsData(data, bpYear) {
    return data.investments.map((item, id) => {
        return {
            case_order: item.name,
            ...createObjectByYears(bpYear, i =>
                <TextInputControl key={i} value={item[i]} id={id + "year" + i} min={0}
                                  disabled={true}/>)
        }
    })
}

function getOperationalCostsData(data, bpYear) {
    return data.operational_costs.map((item, id) => {
        return {
            case_order: item.name,
            ...createObjectByYears(bpYear, i =>
                <TextInputControl key={i} value={item[i]} id={id + "year" + i} min={0}
                                  disabled={true}/>)
        }
    })
}

function getRevenuesData(data, schemeYear) {
    return data.revenues.map((item, id) => {
        return {
            case_order: item.name,
            ...createObjectByYears(schemeYear, i =>
                <TextInputControl key={i} value={item[i]} id={id + "year" + i} min={0}
                                  disabled={true}/>)
        }
    })
}

function getCashData(data, schemeYear) {
    return data.cash_values.map((item, id) => {
        return {
            name: item.name,
            ...createObjectByYears(schemeYear, i =>
                <TextInputControl key={i} value={item[i]} id={id + "year" + i} min={0}
                                  disabled={true}/>)
        }
    })
}

function getEnergySavingsTotalData(data, schemeYear) {
    return data.energy_savings_total.map((item, id) => {
        return {
            case_order: item.name,
            ...createObjectByYears(schemeYear, i =>
                <TextInputControl key={i} value={item[i]} id={id + "year" + i} min={0}
                                  disabled={true}/>)
        }
    })
}

function getRenovationsData(data, bpYear) {
    return data.number_of_renovations.map((item, id) => {
        return {
            case_order: item.name,
            ...createObjectByYears(bpYear, i =>
                <TextInputControl key={i} value={item[i]} id={id + "year" + i} min={0}
                                  disabled={true}/>)
        }
    })
}

function getGraphValues(data) {
    return data.map(v => _.omit(v, 'name'))
}

function getOutputData(dispatch, prefix, project_id, cases_ids) {
    return fetch(BASE_URL + 'api/bp_outputs/', "POST",
        dispatch, {user_id: localStorage.getItem('user_id'), project_id: project_id, case_ids: cases_ids}, prefix)
}

function getInvestmentsByName(name, dispatch, prefix) {
    return fetch(BASE_URL + 'api/search_investments/' + name, "GET", dispatch,
        {user_id: localStorage.getItem('user_id')}, prefix)
}

const getCustomColumns = projectParamsBpYear => [{name: 'investment name', selector: 'name', minWidth: "150px", allowOverflow: 'yes'}].concat(Array(projectParamsBpYear).fill("").map((c, i) => {
    return {
        name: 'year' + (i + 1),
        selector: 'year' + (i + 1),
        style: {marginBottoonValChangem: '7px', marginTop: '7px'},
        maxWidth: "150px",
        allowOverflow: 'yes'
    }
}))
const getOperationalCostsColumns = () => [
    {
        name: '',
        selector: 'name',
        style: {marginBottom: '7px', marginTop: '7px'},
    },
    {
        name: '€/Year',
        selector: 'value',
        style: {marginBottom: '7px', marginTop: '7px'},
    }
]
const getConsiderationsOBRColumns = () => [
    {
        name: 'Considerations for OBR schemes',
        selector: 'consideration',
        style: {marginBottom: '7px', marginTop: '7px'}
    },
    {
        name: '',
        selector: 'value',
        style: {marginBottom: '7px', marginTop: '7px'}
    }
]
const getCashValuesColumns = schemeYear => [{
    name: 'Name',
    selector: 'name',
    minWidth: "150px",
    maxWidth: "150px",
    wrap: 'yes'
}].concat(Array(schemeYear).fill("").map((c, i) => {
    return {
        name: 'year' + (i + 1),
        selector: 'year' + (i + 1),
        style: {marginBottom: '7px', marginTop: '7px'},
        minWidth: "150px",
        maxWidth: "150px",
        wrap: 'yes'
    }
}))
const getBusinessPlanColumns = projectParamsBpYear => [{
    name: '',
    selector: 'name'
}].concat((Array(projectParamsBpYear).fill("").map((c, i) => {
    return {
        name: 'year' + (i + 1),
        selector: 'year' + (i + 1),
        style: {marginBottom: '7px', marginTop: '7px'},
        maxWidth: "150px",
    }
})))
const getResultsColumns = projectParamsBpYear => [{
    name: 'Name',
    selector: 'name',
    minWidth: "150px",
    maxWidth: "150px",
    wrap: 'yes'
}].concat(Array(projectParamsBpYear).fill("").map((c, i) => {
    return {
        name: 'year' + (i + 1),
        selector: 'year' + (i + 1),
        style: {marginBottom: '7px', marginTop: '7px'},
        minWidth: "150px",
        maxWidth: "150px",
        wrap: 'yes'
    }
}))
const getOnBillComponentsColumns = projectParamsBpYear => [{
    name: 'N',
    selector: 'case_order',
    minWidth: "150px",
    maxWidth: "150px",
    wrap: 'yes'
}].concat(Array(projectParamsBpYear).fill("").map((c, i) => {
    return {
        name: 'year' + (i + 1),
        selector: 'year' + (i + 1),
        style: {marginBottom: '7px', marginTop: '7px'},
        minWidth: "150px",
        maxWidth: "150px",
        wrap: 'yes'
    }
}))
const getEnergySavingsGeneratedColumns = projectParamsBpYear => [{
    name: 'N',
    selector: 'case_order',
    minWidth: "150px",
    maxWidth: "150px",
    wrap: 'yes'
}].concat(Array(projectParamsBpYear).fill("").map((c, i) => {
    return {
        name: 'year' + (i + 1),
        selector: 'year' + (i + 1),
        style: {marginBottom: '7px', marginTop: '7px'},
        minWidth: "150px",
        maxWidth: "150px",
        wrap: 'yes'
    }
}))
const getInvestmentsColumns = projectParamsBpYear => [{
    name: 'Name',
    selector: 'case_order',
    minWidth: "150px",
    maxWidth: "150px",
    wrap: 'yes'
}].concat(Array(projectParamsBpYear).fill("").map((c, i) => {
    return {
        name: 'year' + (i + 1),
        selector: 'year' + (i + 1),
        style: {marginBottom: '7px', marginTop: '7px'},
        minWidth: "150px",
        maxWidth: "150px",
        wrap: 'yes'
    }
}))
const getOperationalCostsTableColumns = projectParamsBpYear => [{
    name: 'Name',
    selector: 'case_order',
    minWidth: "150px",
    maxWidth: "150px",
    wrap: 'yes'
}].concat(Array(projectParamsBpYear).fill("").map((c, i) => {
    return {
        name: 'year' + (i + 1),
        selector: 'year' + (i + 1),
        style: {marginBottom: '7px', marginTop: '7px'},
        minWidth: "150px",
        maxWidth: "150px",
        wrap: 'yes'
    }
}))
const getRevenuesColumns = schemeYear => [{
    name: 'Name',
    selector: 'case_order',
    minWidth: "150px",
    maxWidth: "150px",
    wrap: 'yes'
}].concat(Array(schemeYear).fill("").map((c, i) => {
    return {
        name: 'year' + (i + 1),
        selector: 'year' + (i + 1),
        style: {marginBottom: '7px', marginTop: '7px'},
        minWidth: "150px",
        maxWidth: "150px",
        wrap: 'yes'
    }
}))
const getEnergySavingsTotalColumns = schemeYear => [{
    name: 'Name',
    selector: 'case_order',
    minWidth: "150px",
    maxWidth: "150px",
    wrap: 'yes'
}].concat(Array(schemeYear).fill("").map((c, i) => {
    return {
        name: 'year' + (i + 1),
        selector: 'year' + (i + 1),
        style: {marginBottom: '7px', marginTop: '7px'},
        minWidth: "150px",
        maxWidth: "150px",
        wrap: 'yes'
    }
}))
const getRenovationsColumns = projectParamsBpYear => [{
    name: 'N',
    selector: 'case_order',
    minWidth: "150px",
    maxWidth: "150px",
    wrap: 'yes'
}].concat(Array(projectParamsBpYear).fill("").map((c, i) => {
    return {
        name: 'year' + (i + 1),
        selector: 'year' + (i + 1),
        style: {marginBottom: '7px', marginTop: '7px'},
        minWidth: "150px",
        maxWidth: "150px",
        wrap: 'yes'
    }
}))

const BPTextField = ({
                       prefix, dispatch, id, _key, item, setFocus, toUpdate, elemID = null, onValChange = e => {
    }
                   }) => {
    return <Form.Control
        type={"text"}
        size={"sm"}
        id={elemID ? elemID : id + _key}
        key={_key}
        value={item ? item[_key] : ""}
        onChange={e => {
            dispatch(arrayItemUpdateAction(prefix + toUpdate, id,
                _key, e.target.value))
            setFocus({id: e.target.id, pos: getCaretPosition(document.getElementById(e.target.id))})
            onValChange(e)
        }}
    />
};

export {
    addInvestment,
    addInvestmentValue,
    deleteUnusedInvestmentYears,
    deleteUnusedInvestments,
    addBpCases,
    deleteUnusedCaseYears,
    addOperationalCostItem,
    updateNrGsValues,
    getOutputData,
    getResultsData,
    getOnBillComponentsData,
    getEnergySavingsGeneratedData,
    getInvestmentsData,
    getOperationalCostsData,
    getRevenuesData,
    getCashData,
    getRenovationsData,
    getEnergySavingsTotalData,
    getGraphValues,
    getInvestmentsByName,
    getResultsColumns,
    getCustomColumns,
    getOperationalCostsColumns,
    getConsiderationsOBRColumns,
    getCashValuesColumns,
    getBusinessPlanColumns,
    getOnBillComponentsColumns,
    getEnergySavingsGeneratedColumns,
    getInvestmentsColumns,
    getOperationalCostsTableColumns,
    getRevenuesColumns,
    getEnergySavingsTotalColumns,
    getRenovationsColumns,
    BPTextField
}