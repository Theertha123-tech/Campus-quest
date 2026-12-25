from django.urls import path
from .views import LeaderboardListAPIView

urlpatterns = [
    path('', LeaderboardListAPIView.as_view(), name='leaderboard-list'),
]