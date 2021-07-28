from django.db import models
from django.contrib.auth.models import User

from backend.settings import MEDIA_ROOT


class Project(models.Model):
    name = models.CharField(max_length=50)
    user = models.ForeignKey(User, related_name="projects", on_delete=models.PROTECT)
    params = models.JSONField()

    class Meta:
        db_table = "projects"


class Case(models.Model):
    project = models.ForeignKey(Project, related_name='cases', on_delete=models.CASCADE)
    common_params = models.JSONField()
    current_params = models.JSONField()
    planned_params = models.JSONField()

    class Meta:
        db_table = "cases"


class Constants(models.Model):
    file = models.FileField(upload_to='constants/')
    user = models.OneToOneField(User, related_name='constants', on_delete=models.CASCADE)
    city_climate = models.JSONField()
    thermal_data = models.JSONField()
    envelope_windows = models.JSONField()
    heating_dhw = models.JSONField()
    other_thermal_data = models.JSONField()
    variable_costs = models.JSONField()
    default_uncertainty = models.JSONField()
    uncertain_variables = models.JSONField()

    class Meta:
        db_table = "constants"
