import django
django.setup()
from casecalc.case_func import CaseFunc
from api.models import Project, Case, Constants
import unittest
from django.contrib.auth.models import User


class TestCostifissi(unittest.TestCase):
    def test_costifissi_function(self):
        user = User()
        user.save()
        project = Project(pk=1, name="testproject1", user=user, params={})
        cases = [
            Case(project=project, current_params={"current_heating_type": "something"}),
            Case(project=project, current_params={"current_heating_type": "something2"})
        ]
        constants = Constants(
            user=user,
            city_climate=[
                {"country": "Italy", "city": "Bologna"},
                {"country": "Germany", "city": "Berlin"}
            ],
            thermal_data=[{}, {}, {}],
            envelope_windows=[{}, {}, {}],
            heating_dhw=[{}, {}, {}],
            other_thermal_data=[{}, {}, {}],
            variable_costs=[{}, {}, {}],
            default_uncertainty=[{}, {}, {}],
            uncertain_variables=[{}, {}, {}]
        )
        constants.save()
        case_func = CaseFunc(user, project, cases)
        loan_check = 1
        loan_value = 1
        bonus_check = 1
        bonus_value = 1

        case_func.costifissi(loan_check, loan_value, bonus_check, bonus_value)
        pass
