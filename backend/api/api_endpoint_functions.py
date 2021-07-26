from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response

from api.serializers import CaseSerializer, ProjectSerializer
from api.services.constants import get_case_data
from api.services import case as case_service
from api.services import project as project_service


@api_view(['POST'])
def auth_test(request):
    return Response({}, status=status.HTTP_200_OK)


@api_view(['GET'])
def get_case_constants(request, user_id):
    return Response(get_case_data(user_id), status=status.HTTP_200_OK)


@api_view(['GET'])
def get_cases_by_project_id(request, project_id):
    cases = case_service.get_by_project_id(project_id)
    case_serializer = CaseSerializer(cases, many=True)
    return Response(case_serializer.data, status=status.HTTP_200_OK)


@api_view(['GET'])
def get_projects_by_user_id(request, user_id):
    projects = project_service.get_by_user_id(user_id)
    project_serializer = ProjectSerializer(projects, many=True)
    return Response(project_serializer.data, status=status.HTTP_200_OK)
