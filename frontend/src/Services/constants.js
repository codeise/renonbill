function validate(constants) {
    let {numberOfApartments, floorPlantArea} = constants;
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

export {validate}