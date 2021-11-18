from import_export import resources
from .models import Project


class ProjectResource(resources.ModelResource):
    def get_queryset(self):
        return Project.objects.filter(id=self.id)

    class Meta:
        model = Project
        fields = ('id', 'name', 'params', 'user_id', 'rating_data', 'report_data')
