from rest_framework import serializers
from .models import Leaderboard


class LeaderboardSerializer(serializers.ModelSerializer):

    team_name = serializers.CharField(
        source='team.name',
        read_only=True
    )

    class Meta:
        model = Leaderboard
        fields = ['id', 'team', 'team_name', 'total_points', 'updated_at']