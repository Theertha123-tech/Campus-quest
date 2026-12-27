
import secrets
from django.contrib.auth.models import User
from django.db import transaction
from rest_framework import serializers

from .models import StudentProfile
from teams.models import Team


class StudentRegistrationSerializer(serializers.ModelSerializer):
    username = serializers.CharField(write_only=True)
    email = serializers.EmailField(write_only=True)
    password = serializers.CharField(write_only=True, min_length=8)
    team_code = serializers.CharField(write_only=True)

    class Meta:
        model = StudentProfile
        fields = [
            'full_name',
            'username',
            'email',
            'password',
            'team_code'
        ]

    def validate_username(self, value):
        if User.objects.filter(username=value).exists():
            raise serializers.ValidationError(
                "This username is already taken."
            )
        return value

    def validate_team_code(self, value):
        if not Team.objects.filter(team_code=value).exists():
            raise serializers.ValidationError(
                "Invalid team code."
            )
        return value

    @transaction.atomic
    def create(self, validated_data):
        team_code = validated_data.pop('team_code')
        password = validated_data.pop('password')
        username = validated_data.pop('username')
        email = validated_data.pop('email')

        team = Team.objects.get(team_code=team_code)

        user = User.objects.create_user(
            username=username,
            email=email,
            password=password
        )

        profile = StudentProfile.objects.create(
            user=user,
            team=team,
            **validated_data
        )

        return profile


class TeamRegistrationSerializer(serializers.Serializer):
    team_name = serializers.CharField(max_length=100)
    full_name = serializers.CharField(max_length=150)
    username = serializers.CharField(max_length=150)
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True, min_length=8)

    def validate_username(self, value):
        if User.objects.filter(username=value).exists():
            raise serializers.ValidationError(
                "This username is already taken."
            )
        return value

    def validate_team_name(self, value):
        if Team.objects.filter(name=value).exists():
            raise serializers.ValidationError(
                "This team name is already registered."
            )
        return value

    @transaction.atomic
    def create(self, validated_data):
        team_code = secrets.token_hex(4).upper()

        team = Team.objects.create(
            name=validated_data['team_name'],
            team_code=team_code
        )

        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password']
        )

        profile = StudentProfile.objects.create(
            user=user,
            team=team,
            full_name=validated_data['full_name'],
            is_team_leader=True
        )

        return profile
