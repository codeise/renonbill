import stat

from django.contrib.auth.models import User
from django.http import HttpResponse
from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response

from backend.settings import MEDIA_ROOT
from api.models import Constants
from api.serializers import CaseSerializer, ProjectSerializer, ConstantsSerializer
from api.services.constants import get_case_data, import_constants
from api.services import case as case_service
from api.services import project as project_service
from api.services import constants as constants_service
import os.path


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


@api_view(['GET'])
def get_constants_by_user_id(request, user_id):
    try:
        constants = constants_service.get_by_user_id(user_id)
    except Constants.DoesNotExist:
        return Response({}, status=status.HTTP_204_NO_CONTENT)
    constants_serializer = ConstantsSerializer(constants, many=False)
    return Response(constants_serializer.data, status=status.HTTP_200_OK)


@api_view(['POST'])
def upload_constants(request):
    # form = ConstantsForm(request.POST, request.FILES)
    # if form.is_valid():
    user_id = request.user.id
    file = request.FILES['constants_file']
    extension = os.path.splitext(file.name)[1]
    file_name = str(file.name)
    file.name = str(user_id) + str(extension)
    file_path = os.path.join(MEDIA_ROOT, "constants", file.name)
    if os.path.exists(file_path):
        os.remove(file_path)
    try:
        constants = Constants.objects.get(user_id=user_id)
        constants.file = file
    except Constants.DoesNotExist:
        constants = Constants(user_id=user_id, file=file)

    constants.file_name = file_name
    constants.save()
    try:
        import_constants(constants)
    except KeyError:
        return HttpResponse([], status=status.HTTP_500_INTERNAL_SERVER_ERROR)
    # Redirect to the document list after POST
    return HttpResponse(constants, status=status.HTTP_200_OK)


@api_view(['GET'])
def download_constants(request, user_id):
    try:
        constants = constants_service.get_by_user_id(user_id)
    except Constants.DoesNotExist:
        return Response({}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

    file = constants.file
    data = file.read()

    response = HttpResponse(data, content_type='application/vnd.ms-excel')
    response['Content-Disposition'] = 'attachment; filename="{}"'.format(constants.file_name)

    return response


@api_view(['GET'])
def get_heating_types(request):
    result = constants_service.get_heating_types(request.user.id)
    if not result:
        return Response({}, status=status.HTTP_204_NO_CONTENT)

    return Response(result, status=status.HTTP_200_OK)


@api_view(['GET'])
def get_dhw_types(request):
    result = constants_service.get_dhw_types(request.user.id)
    if not result:
        return Response({}, status=status.HTTP_204_NO_CONTENT)

    return Response(result, status=status.HTTP_200_OK)
