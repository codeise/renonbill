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

function updateNrAndGsValues(dispatch, cases) {
    cases.data.map(item => {
        dispatch(prefixUpdateAction("BusinessPlan_nrValues",))
        dispatch(prefixUpdateAction("BusinessPlan_gsValues",))
    })
}

function updateNrGsValues(dispatch, nrGsValues, cases, cases_bp_data) {
    dispatch(keyValueUpdateAction("BusinessPlan_nrGsValues", cases.map(item => {
        const bp_data = cases_bp_data.filter(elem => elem.case_id === item.id)
        return {
            ...nrGsValues.find(elem => {
                return elem.id === item.id
            }),
            case_id: item.id,
            nrValues: {
                ...bp_data.map(elem => {
                    return {["year" + elem.year]: elem.renovation_count}
                }),
            },
            gsValues: {
                ...bp_data.map(elem => {
                    return {["year" + elem.year]: elem.government_subsidy}
                }),
            }
        }
    })))
}

export {
    addInvestment,
    addInvestmentValue,
    deleteUnusedInvestmentYears,
    deleteUnusedInvestments,
    addBpCase,
    deleteUnusedCaseYears,
    addOperationalCostItem,
    updateNrAndGsValues,
    updateNrGsValues,
}