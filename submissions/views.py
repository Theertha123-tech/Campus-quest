
from rest_framework import generics, status
from rest_framework.views import APIView
from rest_framework.response import Response

from django.shortcuts import get_object_or_404
from django.utils import timezone

from .models import Submission
from .serializers import SubmissionSerializer


# List all submissions and create new submissions
class SubmissionListCreateAPIView(generics.ListCreateAPIView):

    queryset = Submission.objects.all()
    serializer_class = SubmissionSerializer


# Approve or reject a submission

class SubmissionReviewAPIView(APIView):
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
