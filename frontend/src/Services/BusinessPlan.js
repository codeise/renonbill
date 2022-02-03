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

function deleteUnusedYears(project_id) {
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

export {
    addInvestment, addInvestmentValue, deleteUnusedYears, deleteUnusedInvestments
}