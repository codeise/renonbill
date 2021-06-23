def calculate_area(x, y):
    return x * y


def calc_volume(x):
    if x <= 0:
        raise Exception("x must be bigger than 0")
    return pow(x, 3)
