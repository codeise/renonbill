from import_export import resources
from .models import Project, Case


class ProjectResource(resources.ModelResource):
    class Meta:
        model = Project


class CaseResource(resources.ModelResource):
    class Meta:
        model = Case
