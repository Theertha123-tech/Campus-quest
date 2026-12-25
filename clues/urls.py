from django.urls import path
from .views import ClueListAPIView

urlpatterns = [
    path('', ClueListAPIView.as_view(), name='clue-list'),
]