from django.urls import path
from .views import (
    SubmissionListCreateAPIView,
    SubmissionReviewAPIView
)

urlpatterns = [
    path('', SubmissionListCreateAPIView.as_view(), name='submission-list-create'),

    path(
        '<int:pk>/review/',
        SubmissionReviewAPIView.as_view(),
        name='submission-review'
    ),
]