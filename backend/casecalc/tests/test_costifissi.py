import django
django.setup()

import unittest

from django.contrib.auth.models import User

from api.models import Project, Case
from casecalc.case_func import CaseFunc


class TestCostifissi(unittest.TestCase):
    def test_costifissi_function(self):
        user = User()
        project = Project(pk=1, name="testproject1", user=user, params={})
        cases = [
            Case(name="foo", project=project, params={"current_heating_type": "something"}),
            Case(name="boo", project=project, params={"current_heating_type": "something2"})
        ]
        case_func = CaseFunc(user, project, cases)
        loan_check = 1
        loan_value = 1
        bonus_check = 1
        bonus_value = 1

        case_func.costifissi(loan_check, loan_value, bonus_check, bonus_value)
        pass
