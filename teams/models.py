from django.db import models


class Team(models.Model):
    name = models.CharField(max_length=100, unique=True)
    team_code = models.CharField(max_length=20, unique=True)
    score = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name