import {fetch} from "./commonFunctions";
import {prefixUpdateAction} from "./actions";

// if case_ids is null it is implied all cases of the project are taken
function fetchConsumptionData(dispatch, project_id, case_ids = null) {
    return fetch("http://localhost:8000/api/consumption_data/", "POST", {
        user_id: localStorage.getItem("user_id"),
        project_id: project_id,
        case_ids: case_ids
    }).then(r => dispatch(prefixUpdateAction("Project_Details_consumptionData", r.data)))
}

export {fetchConsumptionData}