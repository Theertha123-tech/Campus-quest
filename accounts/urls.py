
from django.urls import path

from .views import (
    TeamRegistrationAPIView,
    StudentRegistrationAPIView,
    LoginAPIView,
    LogoutAPIView,
    CurrentUserAPIView,
    JudgeLoginAPIView
)

urlpatterns = [
    path(
        'register/team/',
        TeamRegistrationAPIView.as_view(),
        name='team-register'
    ),

    path(
        'register/member/',
        StudentRegistrationAPIView.as_view(),
        name='member-register'
    ),

    path(
        'login/',
        LoginAPIView.as_view(),
        name='login'
    ),

    path(
        'judge-login/',
        JudgeLoginAPIView.as_view(),
        name='judge-login-api'
    ),

    path(
        'logout/',
        LogoutAPIView.as_view(),
        name='logout'
    ),

    path(
        'me/',
        CurrentUserAPIView.as_view(),
        name='current-user'
    ),
]
