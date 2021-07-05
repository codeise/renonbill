import math

from backend.casecalc.case import case


def calculate_area(x, y):
    return x * y


def calc_volume(x):
    if x <= 0:
        raise Exception("x must be bigger than 0")
    return pow(x, 3)


def validate_value(val):
    if not val.isnumeric():
        raise ValueIsNotNumericError
    elif val < 0:
        raise NumberIsNotPositiveError
    else:
        return val


def validate_suraface_to_volume(building_type, wall_height, floor_count, floor_area, s_v):
    if building_type == "multistorey" or building_type == "detached house":
        s_v_min = 2 * (0.5 / (wall_height * floor_count) + 1.7724 / math.sqrt(floor_area))
        if s_v < s_v_min:
            raise SurfaceToVolumeIsLessThanMin(
                "Entered S/V value is less than min S/V value " + "{:.2f}".format(s_v_min))
    return s_v


class NumberIsNotPositiveError(Exception):
    pass


class ValueIsNotNumericError(Exception):
    pass


class SurfaceToVolumeIsLessThanMin(Exception):
    pass


def add_window_values(c):  # function to replace windows_addinput. c is case that we want to add
    if c.envelope_auto:  # value of checkbox at envelope form
        x = 0  # indent, can be deleted
        # take default values.
    else:
        x = 1  # indent, can be deleted
        # take values from user


def add_transmittance_values(c):  # function to replace Transmittances_surfaces_addinput. c is case that we want to add
    """
    On virtual basic code, they check the default checkbox on thremal transmittance here.
    But this value is also assigned to index 0 for each case.
    """
    if c.transmittance_auto:  # value od checkbox left of thermal transmittance text
        x = 0  # indent, can be deleted
        # take default values
    else:
        x = 1  # indent, can be deleted
        # take values from user


def add_heating_input(c):  # function to replace heating_addinput. c is case that we want to add
    """
    take heating values from user.
    """


def add_DHW_input(c):  # function to replace DHW_addinput. c is case that we want to add
    """
    take DHW values from user.
    """


def add_envelope_values(c):  # function to replace envelope_addinput. c is case that we want to add
    if c.envelope_auto:
        x = 0  # indent, can be deleted
        # take default values
    else:
        x = 1  # indent, can be deleted
        # take values from user


cases = []


def add_or_edit_case(add_flag, transmittance_auto, dwelling_count, floor_count, country, city,
                     building_type, build_year, floor_area, position, envelope_auto):
    """
    check if user is making an edit operation or adding case.
    """
    if add_flag:
        c = case()
    else:
        c = 0  # instead of 0, insert selected case to edit

    if building_type != "multistorey":
        floor_count = 1
    if building_type != "apartment":
        position = "--"
    if building_type == "apartment" and position == "--":
        position = "mid"

    c.transmittance_auto = transmittance_auto
    c.dwelling_count = max(1, dwelling_count)
    c.floor_count = max(1, floor_count)
    c.country = country
    c.city = city
    c.building_type = building_type
    c.build_year = build_year
    c.floor_area = floor_area
    c.position = position
    c.envelope_auto = envelope_auto

    add_window_values(c)
    add_transmittance_values(c)
    add_heating_input(c)
    add_DHW_input(c)
    add_envelope_values(c)

    """
    Using serializer, create json object of c and send it to frontend
    Lastly update cases and report on frontend and call costifissie
    """


def costifissi():  # TODO function should be renamed
    if len(cases) == 0:
        return None
