from django.db import models
from django.contrib.auth.models import User


class Project(models.Model):
    name = models.CharField(max_length=50)
    user = models.ForeignKey(User, related_name="projects", on_delete=models.PROTECT)
    params = models.JSONField()
    rating_data = models.JSONField(default=dict)
    report_data = models.JSONField(default=dict)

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
    file_name = models.CharField(default="", max_length=100)
    user = models.OneToOneField(User, related_name='constants', on_delete=models.CASCADE)
    city_climate = models.JSONField(default=dict)
    thermal_data = models.JSONField(default=dict)
    envelope_windows = models.JSONField(default=dict)
    heating_dhw = models.JSONField(default=dict)
    other_thermal_data = models.JSONField(default=dict)
    variable_costs = models.JSONField(default=dict)
    default_uncertainty = models.JSONField(default=dict)
    uncertain_variables = models.JSONField(default=dict)

    class Meta:
        db_table = "constants"
