from django.contrib.auth.models import User
from rest_framework import serializers

from api.serializers import ProjectSerializer, ConstantsSerializer


class UserSerializer(serializers.HyperlinkedModelSerializer):
    projects = ProjectSerializer(many=True, read_only=True)
    constants = ConstantsSerializer(many=True, read_only=True)

    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'is_staff', 'projects', 'constants']
