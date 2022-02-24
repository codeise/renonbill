import {createObjectByYears, fetch} from "../commonFunctions";
import {keyValueUpdateAction, prefixUpdateAction} from "../actions";
import {BASE_URL} from "../environment_vars";
import TextInputControl from "../TextInputControl";
import React from "react";
import _ from 'lodash'

function addInvestment(name) {
    return fetch(BASE_URL + 'api/add_investment/', "POST", {name: name})
}

function addInvestmentValue(year, value, name, project_id) {
    return fetch(BASE_URL + 'api/add_investment_value/', 'POST', {
        year: year,
        value: value,
        name: name,
        project_id: project_id
    })
}

function deleteUnusedInvestmentYears(project_id) {
    return fetch(BASE_URL + 'api/delete_unused_investment_years/', 'POST', {
        project_id: project_id
    })
}

function deleteUnusedInvestments(investmentValues, project_id) {
    return fetch(BASE_URL + 'api/delete_unused_investments/', 'POST', {
        investment_values: investmentValues,
        project_id: project_id
    })
}

function addBpCases(year_count, nrGsValues) {
    return fetch(BASE_URL + 'api/add_bp_cases/', 'POST', {
        year_count: year_count,
        nrGsValues: nrGsValues,
    })
}

function deleteUnusedCaseYears(case_id, year) {
    return fetch(BASE_URL + 'api/delete_unused_case_years/', 'POST', {
        case_id: case_id,
        year: year
    })
}

function addOperationalCostItem(project_id, investment_name, value) {
    return fetch(BASE_URL + 'api/add_obr_item/', 'POST', {
        project_id: project_id,
        investment_name: investment_name,
        value: value
    })
}

function updateNrAndGsValues(dispatch, cases) {
    cases.data.map(item => {
        dispatch(prefixUpdateAction("BusinessPlan_nrValues",))
        dispatch(prefixUpdateAction("BusinessPlan_gsValues",))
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
        {user_id: localStorage.getItem('user_id'), project_id: project_id, case_ids: cases_ids}, dispatch, prefix)
}

export {
    addInvestment,
    addInvestmentValue,
    deleteUnusedInvestmentYears,
    deleteUnusedInvestments,
    addBpCases,
    deleteUnusedCaseYears,
    addOperationalCostItem,
    updateNrAndGsValues,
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
    getGraphValues
}