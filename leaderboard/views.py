from rest_framework import generics
from .models import Leaderboard
from .serializers import LeaderboardSerializer


class LeaderboardListAPIView(generics.ListAPIView):

    queryset = Leaderboard.objects.select_related('team').order_by('-total_points')
    serializer_class = LeaderboardSerializer