
from rest_framework import serializers
from .models import Submission


class SubmissionSerializer(serializers.ModelSerializer):

    class Meta:
        model = Submission
        fields = '__all__'
        read_only_fields = [
            'team',
            'status',
            'submitted_at',
            'reviewed_at'
        ]

    def validate(self, data):

        request = self.context.get('request')

        if not request or not request.user.is_authenticated:
            raise serializers.ValidationError(
                "You must be logged in to submit evidence."
            )

        try:
            team = request.user.student_profile.team
        except Exception:
            raise serializers.ValidationError(
                "Your student team profile could not be found."
            )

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
