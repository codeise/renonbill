"""api URL Configuration

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/3.2/topics/http/urls/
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
from django.contrib.auth.models import User
from django.urls import path, include
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

from .views import ProjectList, ProjectDetail, CaseList, CaseDetail, ConstantsList, ConstantsDetail, \
    CustomTokenObtainPairView


def get_user(request):
    return User.objects.get(username=request.data.username)


urlpatterns = [
    path('auth/', include('rest_framework.urls', namespace='rest_framework')),
    path('token/', CustomTokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('get_user/', get_user, name='authenticated-user'),
    path('projects/', ProjectList.as_view(), name='projects-list'),
    path('projects/<int:pk>', ProjectDetail.as_view(), name='projects-detail'),
    path('cases/', CaseList.as_view(), name='cases-list'),
    path('cases/<int:pk>', CaseDetail.as_view(), name='cases-detail'),
    path('constants/', ConstantsList.as_view(), name='constants-list'),
    path('constants/<int:pk>', ConstantsDetail.as_view(), name='constants-detail'),
]
