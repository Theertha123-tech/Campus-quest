
from django.db import models
from django.contrib.auth.models import User
from teams.models import Team


class StudentProfile(models.Model):
    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name='student_profile'
    )

    team = models.ForeignKey(
        Team,
        on_delete=models.CASCADE,
        related_name='members'
    )

    full_name = models.CharField(max_length=150)
    is_team_leader = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.full_name} - {self.team.name}"
