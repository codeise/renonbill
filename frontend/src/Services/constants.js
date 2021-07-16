function validate(constants){
    const [num, floor_area] = constants;
    let errors = [];
    if(num <= 0) {
        errors.push({num: "Number of buildings must be positive"})
    }
    if(floor_area < 10){
        errors.push({floor_area: "Floor area must be >= 10"})
    }
    return errors
}

export {validate}