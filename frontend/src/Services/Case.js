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

function addCase(caseObj) {
    return fetch('http://127.0.0.1:8000/api/cases/', "POST", {
        project_id: props.project_id,
        params: caseObj
    })
}

export {validateCase, addCase}