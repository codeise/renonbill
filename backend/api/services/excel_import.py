import json
from itertools import islice
import re
from collections import OrderedDict


def clean(s):
    if s is None:
        return None
    s = s.lower()
    # Remove invalid characters
    s = re.sub('[^0-9a-zA-Z_]', '', s)
    # Remove leading characters until we find a letter or underscore
    s = re.sub('^[^a-zA-Z_]+', '', s)
    return s


def import_city_list(work_sheet):
    city_climate_list = []
    headers = list(map(lambda x: x.value, work_sheet[1]))
    for row in islice(work_sheet.values, 1, work_sheet.max_row):
        city_climate_row = OrderedDict()
        i = 0
        for header in headers:
            city_climate_row[clean(header)] = row[i]
            i += 1
            city_climate_list.append(city_climate_row)
    # Serialize the list of dicts to JSON
    j = json.dumps(city_climate_list)
    return j
