
from rest_framework import generics, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, BasePermission
from rest_framework.exceptions import PermissionDenied

from django.shortcuts import get_object_or_404
from django.utils import timezone

from .models import Submission
from .serializers import SubmissionSerializer


class IsReviewer(BasePermission):
    """
    Allows administrators and users in the Judges group.
    """

    def has_permission(self, request, view):
        user = request.user

        return (
            user.is_authenticated
            and (
                user.is_staff
                or user.groups.filter(name='Judges').exists()
            )
        )


class SubmissionListCreateAPIView(generics.ListCreateAPIView):
    serializer_class = SubmissionSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user

        # Admins and judges can see all submissions.
        if (
            user.is_staff
            or user.groups.filter(name='Judges').exists()
        ):
            return Submission.objects.all().order_by('-submitted_at')

        # Students can see only their team's submissions.
        profile = getattr(user, 'student_profile', None)

        if profile is None:
            return Submission.objects.none()

        return Submission.objects.filter(
            team=profile.team
        ).order_by('-submitted_at')

    def perform_create(self, serializer):
        profile = getattr(
            self.request.user,
            'student_profile',
            None
        )

        if profile is None:
            raise PermissionDenied(
                "You must have a student team profile to submit evidence."
            )

        serializer.save(team=profile.team)


class SubmissionReviewAPIView(APIView):
    permission_classes = [IsReviewer]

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
