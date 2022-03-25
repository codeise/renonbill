"""avat_api URL Configuration

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/2.0/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path, include, re_path
from django.contrib.auth.models import User
from rest_framework import routers, serializers, viewsets

from avat.view_frontend import ReactAppView, ReactServiceWorkerView, MapAppView, MapManifestView, ReactAppViewTag
from django.conf.urls.static import static
from django.conf import settings
import os

from avat_api.api_functions import *
from avat_api.gold_scripts import *

# Serializers define the API representation.
class UserSerializer(serializers.HyperlinkedModelSerializer):
    class Meta:
        model = User
        fields = ("url", "username", "email", "is_staff")


# ViewSets define the view behavior.
class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSerializer


# Routers provide an easy way of automatically determining the URL conf.
router = routers.DefaultRouter()
router.register(r"users", UserViewSet)

urlpatterns = [
    path("", ReactAppView.as_view(), name="avat-frontend"),
    path('<int:file_id>/<str:tag_name>/', ReactAppViewTag.as_view()),
    path('drill', ReactAppView.as_view()),
    path("service-worker.js", ReactServiceWorkerView.as_view(), name="avat-frontend"),
    path("manifest.json", MapManifestView.as_view(), name="avat-map-manifest"),
    re_path(r"^map/", MapAppView.as_view(), name="avat-map-frontend"),
    path("admin/", admin.site.urls),
    path("api/", include(router.urls)),
    re_path(r"^avat/", include("avat.urls")),
    re_path(r"^settings/", include("settings.urls")),
    re_path(r"^api-auth/", include("rest_framework.urls")),

    path('chunk_files/', get_chunk_files),
    path('chunk_files/<int:parent_file_id>/<int:results_per_page>/<int:page_number>/',
         get_chunk_files_by_parent_file_id),
    path('chunk_files_count/', get_chunk_files_count),
    path('file_statuses/', get_file_statuses),
    path('parent_files/<int:results_per_page>/<int:page_number>/', get_parent_files),
    path('parent_files_in_progress/', get_parent_files_in_progress),
    path('parent_files_dashboard/', get_parent_files_dashboard),
    path('jobs/<int:parent_file_id>/<int:results_per_page>/<int:page_number>/', get_jobs_by_parent_file_id),
    path('job_statuses/', get_job_statuses),
    path('batches/<int:parent_file_id>/<int:results_per_page>/<int:page_number>/', get_batches_by_parent_file_id),
    path('batch_statuses/', get_batch_statuses),


    path('parent_files_count/', get_parent_files_count),
    path('max_bronze_rows_count/', get_max_bronze_rows_count),
    path('max_silver_rows_count/', get_max_silver_rows_count),
    path('max_jobs_count/', get_max_jobs_count),
    path('max_batches_count/', get_max_batches_count),

    path('succeeded_parent_files_count/', get_succeeded_parent_files_count),
    path('succeeded_bronze_rows_count/', get_succeeded_bronze_rows_count),
    path('succeeded_silver_rows_count/', get_succeeded_silver_rows_count),
    path('succeeded_bronze_jobs_count/', get_succeeded_bronze_jobs_count),
    path('succeeded_jobs_count/', get_succeeded_jobs_count),
    path('succeeded_batches_count/', get_succeeded_batches_count),

    path('max_bronze_rows_count/<int:parent_file_id>/', get_max_bronze_rows_count_by_file),
    path('max_silver_rows_count/<int:parent_file_id>/', get_max_silver_rows_count_by_file),
    path('max_jobs_count/<int:parent_file_id>/', get_max_jobs_count_by_file),
    path('max_batches_count/<int:parent_file_id>/', get_max_batches_count_by_file),

    path('succeeded_bronze_rows_count/<int:parent_file_id>/', get_succeeded_bronze_rows_count_by_file),
    path('succeeded_silver_rows_count/<int:parent_file_id>/', get_succeeded_silver_rows_count_by_file),
    path('succeeded_bronze_jobs_count/<int:parent_file_id>/', get_succeeded_bronze_jobs_count_by_file),
    path('succeeded_jobs_count/<int:parent_file_id>/', get_succeeded_jobs_count_by_file),
    path('succeeded_batches_count/<int:parent_file_id>/', get_succeeded_batches_count_by_file),

    path('silver_ordered_by_column/<int:parent_file_id>/<int:results_per_page>/<int:page_number>/<column>/<desc>/',
         silver_ordered_by_column_by_parent_id),

    path('hello_world_test/', hello_world_test  ),
    path('get_file_times/<int:avat_file_id>/', get_file_times),
    path('add_gold_execution/<int:avat_file_id>/<str:name>/', add_gold_execution),
    path('gold_executions_finished/<int:avat_file_id>/', gold_executions_finished),


    path('get_tags/', get_tags),
    path('assign_tag_by_id/<int:tag_id>/<int:avat_file_id>/<str:from_epoch>/<str:to_epoch>/', assign_tag_by_id),
    path('assign_tag_by_name/<str:tag_name>/<int:avat_file_id>/<str:from_epoch>/<str:to_epoch>/', assign_tag_by_name),
    path('avat_basic_auth/', avat_basic_auth),

    # scripts config
    path('gold_scripts/', get_gold_scripts),
] + static(os.path.join(settings.BASE_DIR, "frontend"))
