from django.contrib.auth.models import User
from rest_framework import serializers

from api.serializers import ConstantsSerializer


class UserSerializer(serializers.HyperlinkedModelSerializer):
    constants = ConstantsSerializer(many=True)

    class Meta:
        model = User
        fields = ['url', 'username', 'email', 'is_staff', 'constants']
