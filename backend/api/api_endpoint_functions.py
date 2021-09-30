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

from casecalc.consumi import consumi, consumi_mc, consumi_van
from casecalc.financial import get_npv_params, get_npv_per_case_params
from casecalc.tests.data_provider import create_constants, create_project, create_cases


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
def get_plant_types(request):
    result = constants_service.get_plant_types(request.user.id)
    if not result:
        return Response({}, status=status.HTTP_204_NO_CONTENT)

    return Response(result, status=status.HTTP_200_OK)


@api_view(['POST'])
def get_consumption_data(request):
    user_id = request.data["user_id"]
    project_id = request.data["project_id"]
    case_ids = request.data["case_ids"]

    constants = constants_service.get_by_user_id(user_id)
    project = project_service.get_by_id(project_id)

    if not case_ids:
        cases = case_service.get_by_project_id(project_id)
    else:
        cases = case_service.get_by_ids(case_ids)
    if len(cases) == 0:
        return Response({}, status=status.HTTP_200_OK)
    report = {}
    pub_rating = {}
    ui_output = {}
    p, statics, vcs = get_npv_params(constants)
    p = {}
    vitamax = 30
    vita = min(project.params["time_horizon_years"], vitamax)

    for case in cases:
        p[case.id] = get_npv_per_case_params()
    outflag = 1

    consumi(project, cases, constants, 0, 0, statics, p, vita, report, pub_rating, ui_output, outflag)
    return Response(ui_output, status=status.HTTP_200_OK)


@api_view(['PUT'])
def edit_project_params(request, project_id):
    if project_service.edit_params(project_id, request.data["params"]):
        return Response(status=status.HTTP_200_OK)
    else:
        return Response(status=status.HTTP_500_INTERNAL_SERVER_ERROR)


@api_view(['GET'])
def get_unit_options(request):
    return Response({"optionmjm2": "MJ/m2",
                     "optionmj": "MJ",
                     "optionkwhm": "kWh/m",
                     "optionkwh": "kWh"}, status=status.HTTP_200_OK)


@api_view(['GET'])
def get_unit_currencies(request):
    return Response({"optionmjm2": "€/m2",
                     "optionmj": "€",
                     "optionkwhm": "€/m2",
                     "optionkwh": "€"}, status=status.HTTP_200_OK)


@api_view(['POST'])
def run_monte_carlo(request):
    user_id = request.data["user_id"]
    project_id = request.data["project_id"]
    case_ids = request.data["case_ids"]

    constants = constants_service.get_by_user_id(user_id)
    project = project_service.get_by_id(project_id)

    if not case_ids:
        cases = case_service.get_by_project_id(project_id)
    else:
        cases = case_service.get_by_ids(case_ids)
    if len(cases) == 0:
        return Response({}, status=status.HTTP_200_OK)

    report = {}
    pub_rating = {}
    ui_output = {}
    p, statics, vcs = get_npv_params(constants)
    p = {}
    vitamax = 30
    vita = min(project.params["time_horizon_years"], vitamax)
    for case in cases:
        p[case.id] = get_npv_per_case_params()
    outflag = 1
    mc_values = {}
    nrun = request.data["number_of_monte_carlo_runs"]
    for irun in range(1, nrun + 1):
        mc_values[irun] = {}
        consumi_mc(cases, constants, irun, nrun, outflag, project, pub_rating, report, statics,
                   p, ui_output, vita, 0, vitamax, mc_values)
        # year = 0 for MC, loop through year for VAN
    return Response(ui_output, status=status.HTTP_200_OK)


@api_view(['POST'])
def run_financial_analysis(request):
    user_id = request.data["user_id"]
    project_id = request.data["project_id"]
    case_ids = request.data["case_ids"]

    constants = constants_service.get_by_user_id(user_id)
    project = project_service.get_by_id(project_id)

    if not case_ids:
        cases = case_service.get_by_project_id(project_id)
    else:
        cases = case_service.get_by_ids(case_ids)
    if len(cases) == 0:
        return Response({}, status=status.HTTP_200_OK)

    report = {}
    pub_rating = {}
    ui_output = {}
    p, statics, vcs = get_npv_params(constants)
    p = {}
    vitamax = 30
    vita = min(project.params["time_horizon_years"], vitamax)
    for case in cases:
        p[case.id] = get_npv_per_case_params()
    outflag = 1
    for year in range(0, vitamax + 1):  # self.project["number_of_monte_carlo_runs"]
        consumi_van(cases, constants, 0, outflag, project, pub_rating, report, statics,
                    p, ui_output, vita, year)
