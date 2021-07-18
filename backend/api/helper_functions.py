def append_if_not_existent(l, v):
    if v not in l:
        l.append(v)


def safe_append(d, k, v):
    if k not in d:
        d[k] = list()
    append_if_not_existent(d[k], v)

