import {fetch} from "../commonFunctions";

function validateCase(caseObj) {
    let {numberOfApartments, floorPlantArea} = caseObj;
    console.log(numberOfApartments, floorPlantArea)
    let errors = {};
    if (numberOfApartments <= 0) {
        errors.numberOfApartments = "Number of apartments must be positive"
    }
    if (floorPlantArea < 10) {
        errors.floorPlantArea = "Floor plant area must be >= 10"
    }

    return errors
}

function addCase(project_id, caseObj) {
    console.log(project_id, caseObj)
    return fetch('http://127.0.0.1:8000/api/cases/', "POST", {
        project_id: project_id,
        common_params: caseObj,
        current_params: {},
        planned_params: {}
    })
}

export {validateCase, addCase}