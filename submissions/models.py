from django.db import models
from teams.models import Team
from clues.models import Clue


class Submission(models.Model):

    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('approved', 'Approved'),
        ('rejected', 'Rejected'),
    ]

    team = models.ForeignKey(
        Team,
        on_delete=models.CASCADE,
        related_name='submissions'
    )

    clue = models.ForeignKey(
        Clue,
        on_delete=models.CASCADE,
        related_name='submissions'
    )

    image_url = models.URLField()
    description = models.TextField(blank=True)

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='pending'
    )

    submitted_at = models.DateTimeField(auto_now_add=True)

    reviewed_at = models.DateTimeField(null=True, blank=True)

    def __str__(self):
        return f"{self.team.name} - {self.clue.title}"