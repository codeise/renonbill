import os
import django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "backend.settings")
django.setup()

from api.services.constants import import_constants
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
        cls.constants = import_constants(cls.user.id, '../../../stuff/excel_app/tools_default_data.xlsx')
        cls.project = Project.objects.create(name='TestProject', params={}, user_id=cls.user.id)
        cls.cases.append(
            Case.objects.create(project_id=cls.project.id, common_params={},
                                planned_params={},
                                current_params={"current_heating_type": "something1"}))
        cls.cases.append(
            Case.objects.create(project_id=cls.project.id, common_params={},
                                planned_params={},
                                current_params={"current_heating_type": "something2"}))
        cls.cases.append(
            Case.objects.create(project_id=cls.project.id, common_params={},
                                planned_params={},
                                current_params={"current_heating_type": "something3"}))

    @classmethod
    def tearDown(cls):
        pass

    def test_validate_value(self):
        self.assertEqual(self.user.username, 'admin', "Admin name check")
        self.assertEqual(self.constants.thermal_data[0]['height'], 3.8, "ThermalData[0].height check")


if __name__ == '__main__':
    TestDatabeseCalc.main()
