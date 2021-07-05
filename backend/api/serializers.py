from django.contrib.auth.models import User
from rest_framework import serializers
from rest_framework.fields import JSONField
from rest_framework.relations import PrimaryKeyRelatedField

from .models import Project, Case, Constants


class ConstantsSerializer(serializers.ModelSerializer):
    user_id = PrimaryKeyRelatedField(source='user', queryset=User.objects.all())
    thermal_data = JSONField()
    envelope_windows = JSONField()
    heating_dhw = JSONField()
    other_thermal_data = JSONField()
    variable_costs = JSONField()
    default_uncertainty = JSONField()
    uncertain_variables = JSONField()

    class Meta:
        model = Constants
        fields = ['id', 'user_id', 'thermal_data', 'envelope_windows', 'heating_dhw', 'other_thermal_data',
                  'variable_costs', 'default_uncertainty', 'uncertain_variables']


class CaseSerializer(serializers.ModelSerializer):
    project_id = PrimaryKeyRelatedField(source='project', queryset=Project.objects.all())
    params = JSONField()

    class Meta:
        model = Case
        fields = ['id', 'name', 'project_id', 'params']


class ProjectSerializer(serializers.ModelSerializer):
    user_id = PrimaryKeyRelatedField(source='user', queryset=User.objects.all())
    params = JSONField()

    class Meta:
        model = Project
        fields = ['id', 'name', 'user_id', 'params']
