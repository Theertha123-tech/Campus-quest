from django.urls import path
from .views import TeamRegistrationAPIView, StudentRegistrationAPIView
from .views import LoginAPIView
from .views import LogoutAPIView
from .views import CurrentUserAPIView
urlpatterns = [
    path('register/team/', TeamRegistrationAPIView.as_view(), name='team-register'),
    path('register/member/', StudentRegistrationAPIView.as_view(), name='member-register'),
    path('login/', LoginAPIView.as_view(), name='login'),
    path('logout/', LogoutAPIView.as_view(), name='logout'),
    path('me/', CurrentUserAPIView.as_view(), name='current-user'),
]