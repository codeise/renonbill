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
    else
        return val


class NumberIsNotPositiveError(Exception):
    pass


class ValueIsNotNumericError(Exception):
    pass
