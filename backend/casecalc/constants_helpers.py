def get_value_from_constants_sheet(sheet, search_name, search_value, find_name):
    for row in sheet:
        if row[search_name] == search_value:
            return row[find_name]
    return None


# row and column are 1-based not 0-based
def get_value_from_constants_sheet_by_indices(sheet, row_index, column_index):
    ri = 1
    for row in sheet:
        if ri == row_index:
            ci = 1
            for column in row:
                if ci == column_index:
                    return row[column]
                ci += 1
        ri += 1
    return None


# calculate RAD and ROD0 values according to original code
def caluculate_rad(city_climate_sheet):
    for row in city_climate_sheet:
        heating_on_off = row['heatingonoff']
        january_value = row['january']
        print(heating_on_off, january_value)
