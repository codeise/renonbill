import os
import django
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "backend.settings")
django.setup()

from api.models import Project, Case, Constants
from api.services.excel_import import get_all_constants
from django.contrib.auth.models import User
from django.test import TestCase


class TestDatabeseCalc(TestCase):
    databases = {'default'}
    user = None
    project = None
    cases = []
    constants = None

    @classmethod
    def setUp(cls):
        cls.user = User.objects.create(username='admin', email='admin@admin.com', password='Renon303',
                                       is_superuser=True)
        constants = get_all_constants()
        cls.constants = Constants.objects.create(user_id=cls.user.id, city_climate=constants['city_climate'],
                                                 thermal_data=constants['thermal_data'],
                                                 variable_costs=constants['variable_costs'])
        cls.project = Project.objects.create(name='TestProject', params={}, user_id=cls.user.id)
        cls.cases.append(
            Case.objects.create(project=cls.project, current_params={"current_heating_type": "something1"}))
        cls.cases.append(
            Case.objects.create(project=cls.project, current_params={"current_heating_type": "something2"}))
        cls.cases.append(
            Case.objects.create(project=cls.project, current_params={"current_heating_type": "something3"}))

    @classmethod
    def tearDown(cls):
        pass

    def test_validate_value(self):
        self.assertEqual(User.objects.get(id=2).username, 'admin', "Name does not match!")


if __name__ == '__main__':
    TestDatabeseCalc.main()
