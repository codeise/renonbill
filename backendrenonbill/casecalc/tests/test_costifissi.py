import django

# from backendrenonbill.casecalc.case_func import CaseFunc

django.setup()
from backendrenonbill.api.models import Constants, Project, Case

import unittest

from django.contrib.auth.models import User


class TestCostifissi(unittest.TestCase):
    def test_costifissi_function(self):
        user = User()
        project = Project(pk=1, name="testproject1", user=user, params={})
        cases = [
            Case(name="foo", project=project, current_params={"current_heating_type": "something"}),
            Case(name="boo", project=project, current_params={"current_heating_type": "something2"})
        ]
        constants = Constants(
            user=user,
            city_climate=[
                {"country": "Italy", "city": "Bologna"},
                {"country": "Germany", "city": "Berlin"}
            ]
        )
        constants.save()
        # case_func = CaseFunc(user, project, cases)
        loan_check = 1
        loan_value = 1
        bonus_check = 1
        bonus_value = 1

        # case_func.costifissi(loan_check, loan_value, bonus_check, bonus_value)
        pass
