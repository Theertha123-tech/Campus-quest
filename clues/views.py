from rest_framework import generics
from .models import Clue
from .serializers import ClueSerializer


class ClueListAPIView(generics.ListAPIView):
    queryset = Clue.objects.filter(is_active=True)
    serializer_class = ClueSerializer