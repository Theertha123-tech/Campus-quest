
from rest_framework import generics
from teams.models import Team
from .serializers import LeaderboardSerializer


class LeaderboardListAPIView(generics.ListAPIView):
    queryset = Team.objects.order_by('-score')
    serializer_class = LeaderboardSerializer
