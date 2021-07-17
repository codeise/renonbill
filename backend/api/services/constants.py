from api.helper_functions import append_if_not_existent, safe_append
from api.repositories import constants as constants_repo


def get_case_data(user_id):
    constants = constants_repo.get_by_user_id(user_id)
    countries = {}

    for cc in constants.city_climate:
        if cc["country"] not in countries:
            countries[cc["country"]] = {}
        safe_append(countries[cc["country"]], "cities", cc["city"])

    for td in constants.thermal_data:
        if td["country"] not in countries:
            countries[td["country"]] = {}

        safe_append(countries[td["country"]], "building_types", td["building_type"])
        safe_append(countries[td["country"]], "building_years", td["building_year"])

    return countries
