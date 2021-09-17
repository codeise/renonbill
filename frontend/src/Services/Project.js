import {fetch} from "../commonFunctions";
import {BASE_URL} from "../environment_vars";

function editProjectParams(project_id, params) {
    return fetch(BASE_URL + 'api/project_params/' + project_id, "PUT", {params: params})
}

function deleteProject(id) {
    return fetch(BASE_URL + 'api/projects/' + id, "DELETE")
}

export {
    editProjectParams, deleteProject
}