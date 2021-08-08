from casecalc.constants_helpers import get_value_from_sheet_multi


def get_fuel_cost(sheet, country, year):
    return get_value_from_sheet_multi(
        sheet, [("country", country.lower()), ("source", "methane_gas")], "p"+str(year)
    )


def get_electric_cost(sheet, country, year):
    return get_value_from_sheet_multi(
        sheet, [("country", country.lower()), ("source", "electric_energy")], "p"+str(year)
    )


def get_pellet_cost(sheet, country, year):
    return get_value_from_sheet_multi(
        sheet, [("country", country.lower()), ("source", "pellet")], "p"+str(year)
    )


def get_vita(sheet):
    row = sheet[0]
    return len(row) - 4


def get_discount_rate(sheet, country):
    return get_value_from_sheet_multi(
        sheet, [("country", country.lower()), ("source", "discount rate")], "variation_rate_per_year"
    )
