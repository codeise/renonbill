from unittest import TestCase

import os
import django


os.environ.setdefault("DJANGO_SETTINGS_MODULE", "backend.settings")
django.setup()


from django.contrib.auth.models import User


class TestDatabeseCalc(TestCase):
    databases = {'default'}

    @classmethod
    def setUp(cls):
        User.objects.create(id=1, username='admin', email='admin@admin.com', password='Renon303', is_superuser=True)
        pass

    @classmethod
    def tearDown(cls):
        pass

    def test_validate_value(self):
        self.assertEqual(User.objects.get(id=1).username, 'admin', "Name does not match!")


if __name__ == '__main__':
    TestDatabeseCalc.main()
