from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response

from api.services.constants import get_case_data


@api_view(['POST'])
def auth_test(request):
    return Response({}, status=status.HTTP_200_OK)


@api_view(['GET'])
def get_case_constants(request, user_id):
    return Response(get_case_data(user_id), status=status.HTTP_200_OK)
