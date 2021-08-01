import os
import django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "backend.settings")
django.setup()

from django.core.files import File
from api.services.constants import import_constants
from api.models import Project, Case, Constants
from django.contrib.auth.models import User
from unittest import TestCase


class TestDatabaseCalc(TestCase):
    databases = {'testing'}
    user = None
    project = None
    cases = []
    constants = None

    @classmethod
    def setUp(cls):
        cls.user = User(username='admin', email='admin@admin.com', is_superuser=True)
        cls.user.set_password('Renon303')
        cls.user.save()
        with open('/home/borgdrone7/lappal/renonbill/stuff/excel_app/tools_default_data.xlsx', 'rb') as fi:
            file = File(fi, name=os.path.basename(fi.name))
            cls.constants = Constants(user_id=cls.user.id, file=file)
            cls.constants.save()
            import_constants(cls.constants)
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
    TestDatabaseCalc.main()
