
from rest_framework import generics, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from rest_framework.exceptions import PermissionDenied

from django.shortcuts import get_object_or_404
from django.utils import timezone

from .models import Submission
from .serializers import SubmissionSerializer


class SubmissionListCreateAPIView(generics.ListCreateAPIView):
    serializer_class = SubmissionSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        if self.request.user.is_staff:
            return Submission.objects.all().order_by('-submitted_at')

        profile = getattr(self.request.user, 'student_profile', None)

        if profile is None:
            return Submission.objects.none()

        return Submission.objects.filter(
            team=profile.team
        ).order_by('-submitted_at')

    def perform_create(self, serializer):
        profile = getattr(self.request.user, 'student_profile', None)

        if profile is None:
            raise PermissionDenied(
                "You must have a student team profile to submit evidence."
            )

        serializer.save(team=profile.team)


class SubmissionReviewAPIView(APIView):
    permission_classes = [IsAdminUser]

    def post(self, request, pk):
        submission = get_object_or_404(Submission, pk=pk)
        decision = request.data.get('status')

        if decision not in ['approved', 'rejected']:
            return Response(
                {'error': 'Invalid review status'},
                status=status.HTTP_400_BAD_REQUEST
            )

        if submission.status != 'pending':
            return Response(
                {'error': 'This submission has already been reviewed'},
                status=status.HTTP_400_BAD_REQUEST
            )

        submission.status = decision
        submission.reviewed_at = timezone.now()
        submission.save()

        if decision == 'approved':
            submission.team.score += submission.clue.points
            submission.team.save()

        return Response({
            'message': f'Submission {decision} successfully',
            'status': submission.status
        })
