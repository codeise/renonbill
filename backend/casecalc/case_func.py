class CaseFunc:
    def __init__(self, user, project, cases):
        self.user = user
        self.project = project
        self.cases = cases
        pass

    def costifissi(self, loan_check, loan_value, bonus_check, bonus_value):  # TODO function needs to be renamed
        if loan_check:
            loan = min(loan_value / 100, 1)
        else:
            loan = 0
        if bonus_check:
            bonus = min(bonus_value / 100, 1)  # bonus also mentioned as tax incentive int he code
        else:
            bonus = 0
        self.project.params["bonus"] = bonus

        for case in self.cases:
            params = case.params
            name = case.name
            # CountryCity()
            # writeparam()
            # readparam_VC()

            current_heating_type = params["current_heating_type"]

        # loop start
        # operations
        # go next at serializer


class DefaultValueError(Exception):
    pass
