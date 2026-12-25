from django.urls import path
from .views import TeamListAPIView

urlpatterns = [
    path('', TeamListAPIView.as_view(), name='team-list'),
]