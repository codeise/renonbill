import {fetch} from "../commonFunctions";
import {BASE_URL} from "../environment_vars";

function editProjectParams(project_id, params) {
    return fetch(BASE_URL + 'api/project_params/' + project_id, "PUT", {params: params})
}

export {
    editProjectParams
}