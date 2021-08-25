const login_route = "/login"
const home_route = "/home"

const burner_types_map_names = {
    "1-Type B open chamber": "1",
    "2-Type C sealed chamber": "2",
    "3- Gas/diesel modulating": "3",
    "4- Condensing": "4",
    "5- Gas/diesel on-off": "5",
    "6- Air cooled": "6",
}

const burner_types_map_indices = {
    "1": "1-Type B open chamber",
    "2": "2-Type C sealed chamber",
    "3": "3- Gas/diesel modulating",
    "4": "4- Condensing",
    "5": "5- Gas/diesel on-off",
    "6": "6- Air cooled",
}

const plant_types_map_names = {
    "1- Open chamber centralized": "1",
    "2- Sealed chamber autonomous": "2"
}

const plant_types_map_indices = {
    "1": "1- Open chamber centralized",
    "2": "2- Sealed chamber autonomous",
}

const emitter_types_map_name = {
    "1- Radiators": "1",
    "2- Radiators with Valve": "2",
    "3- Fan coil": "3",
    "4- Floor panels": "4",
    "5- Ceiling and wall panels": "5",
    "6- Other types": "6",
}

const emitter_types_map_indices = {
    "1": "1- Radiators",
    "2": "2- Radiators with Valve",
    "3": "3- Fan coil",
    "4": "4- Floor panels",
    "5": "5- Ceiling and wall panels",
    "6": "6- Other types",
}

const units_map_names = {
    "MJ/m2": "optionmjm2",
    "MJ": "optionmj",
    "kWh/m": "optionkwhm",
    "kWh": "optionkwh",
}

const units_map_indices = {
    "optionmjm2": "MJ/m2",
    "optionmj": "MJ",
    "optionkwhm": "kWh/m",
    "optionkwh": "kWh",
}

const units_currencies_map = {
    "optionmjm2": "€/m2",
    "optionmj": "€",
    "optionkwhm": "€/m2",
    "optionkwh": "€",
}

export {
    login_route, home_route, plant_types_map_names, plant_types_map_indices, burner_types_map_names,
    burner_types_map_indices, emitter_types_map_name, emitter_types_map_indices, units_map_names, units_map_indices,
    units_currencies_map
}