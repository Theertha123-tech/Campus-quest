
from rest_framework import serializers
from teams.models import Team


class LeaderboardSerializer(serializers.ModelSerializer):
    team_name = serializers.CharField(source='name', read_only=True)
    total_points = serializers.IntegerField(source='score', read_only=True)

    class Meta:
        model = Team
        fields = ['id', 'team_name', 'total_points']
