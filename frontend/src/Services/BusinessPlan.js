import {dispatchSetField, fetch} from "../commonFunctions";
import {keyValueUpdateAction, prefixUpdateAction} from "../actions";
import _ from "lodash"
import {BASE_URL} from "../environment_vars";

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

function addBpCase(year, nrValue, gsValue, case_id) {
    return fetch(BASE_URL + 'api/add_bp_case/', 'POST', {
        year: year,
        renovation_count: nrValue,
        government_subsidy: gsValue,
        case_id: case_id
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


export {
    addInvestment,
    addInvestmentValue,
    deleteUnusedInvestmentYears,
    deleteUnusedInvestments,
    addBpCase,
    deleteUnusedCaseYears,
    addOperationalCostItem,
}