
from django.contrib.auth import authenticate, login, logout
from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import AllowAny

from .serializers import (
    StudentRegistrationSerializer,
    TeamRegistrationSerializer
)


class TeamRegistrationAPIView(generics.CreateAPIView):
    serializer_class = TeamRegistrationSerializer
    permission_classes = [AllowAny]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        profile = serializer.save()

        return Response({
            "message": "Team registered successfully!",
            "team_name": profile.team.name,
            "team_code": profile.team.team_code,
            "leader_name": profile.full_name,
            "username": profile.user.username
        }, status=status.HTTP_201_CREATED)


class StudentRegistrationAPIView(generics.CreateAPIView):
    serializer_class = StudentRegistrationSerializer
    permission_classes = [AllowAny]


class LoginAPIView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        username = request.data.get('username')
        password = request.data.get('password')

        user = authenticate(
            request,
            username=username,
            password=password
        )

        if user is not None:
            login(request, user)
            profile = user.student_profile

            return Response({
                "message": "Login successful!",
                "username": user.username,
                "full_name": profile.full_name,
                "team": profile.team.name,
                "is_team_leader": profile.is_team_leader
            }, status=status.HTTP_200_OK)

        return Response({
            "error": "Invalid username or password."
        }, status=status.HTTP_401_UNAUTHORIZED)


class LogoutAPIView(APIView):
    def post(self, request):
        logout(request)

        return Response({
            "message": "Logout successful!"
        }, status=status.HTTP_200_OK)

class CurrentUserAPIView(APIView):
    def get(self, request):

        if not request.user.is_authenticated:
            return Response({
                "error": "User is not logged in."
            }, status=status.HTTP_401_UNAUTHORIZED)

        profile = request.user.student_profile

        return Response({
            "username": request.user.username,
            "full_name": profile.full_name,
            "team": profile.team.name,
            "team_score": profile.team.score,
            "is_team_leader": profile.is_team_leader
        }, status=status.HTTP_200_OK)
