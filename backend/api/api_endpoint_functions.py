from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response

from api.models import Constants


@api_view(['POST'])
def auth_test(request):
    return Response({}, status=status.HTTP_200_OK)
