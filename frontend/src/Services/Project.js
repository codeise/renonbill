import {fetch} from "../commonFunctions";

function editProjectParams(project_id, params) {
    return fetch('http://127.0.0.1:8000/api/project_params/' + project_id, "PUT", {params: params})
}

export {
    editProjectParams
}