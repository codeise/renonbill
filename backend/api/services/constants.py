from api.helper_functions import append_if_not_existent
from api.repositories import constants as constants_repo


def get_case_data(user_id):
    constants = constants_repo.get_by_user_id(user_id)
    countries = list()
    cities = {}
    for cc in constants.city_climate:
        append_if_not_existent(countries, cc["country"])
        if not cities.get(cc["country"]):
            cities[cc["country"]] = list()
        cities[cc["country"]].append(cc["city"])

    building_types = list()
    building_years = list()
    for td in constants.thermal_data:
        append_if_not_existent(building_types, td["building_type"])
        append_if_not_existent(building_years, td["building_year"])

    return {
        "countries": countries,
        "cities": cities,
        "building_types": building_types,
        "building_years": building_years,
    }
