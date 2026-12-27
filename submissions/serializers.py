
from rest_framework import serializers
from .models import Submission


class SubmissionSerializer(serializers.ModelSerializer):

    class Meta:
        model = Submission
        fields = '__all__'
        read_only_fields = [
            'status',
            'submitted_at',
            'reviewed_at'
        ]

    def validate(self, data):
        team = data.get('team')
        clue = data.get('clue')

        existing = Submission.objects.filter(
            team=team,
            clue=clue
        )

        if existing.filter(status='approved').exists():
            raise serializers.ValidationError(
                "This clue has already been approved for your team."
            )

        if existing.filter(status='pending').exists():
            raise serializers.ValidationError(
                "You already have a pending submission for this clue."
            )

        return data
