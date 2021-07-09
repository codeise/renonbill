from api.models import Case


class CaseFunc:
    def __init__(self, project):
        self.project = project
        pass

    def costifissi(self, loan_check, loan_value, bonus_check, bonus_value):  # TODO function needs to be renamed
        if loan_check:
            loan = min(loan_value/100, 1)
        else:
            loan = 0
        if bonus_check:
            bonus = min(bonus_value/100, 1)  # bonus also mentioned as tax incentive int he code
        else:
            bonus = 0
        self.project.params["bonus"] = bonus

        cases = Case.objects.all().filter(project__id=self.project.id)
        for case in cases:
            CountryCity()
            writeparam()
            readparam_VC()

            current_heating_type = case.params["current_heating_type"]
            current_DHW_type = case.params["current_DHW_type"]
            planned_heating_type = case.params["planned_heating_type"]
            planned_DHW_type = case.params["planned_DHW_type"]


        # loop start
        # operations
        # go next at serializer

class DefaultValueError(Exception):
    pass
