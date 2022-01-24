from django.db.models import Q

from api.models import BpCase, BpProject, OcProject


def get_data_from_bp_cases(case_id, year):
    return BpCase.objects.filter(Q(case_id=case_id) & Q(year=year)).get()


def get_data_from_bp_projects(project_id, investment_name):
    return BpProject.objects.filter(Q(project_id=project_id) & Q(investment_id__name=investment_name)).get()


def get_data_from_oc_projects(project_id, investment_name):
    return OcProject.objects.filter(Q(project_id=project_id) & Q(investment_id__name=investment_name)).get()
