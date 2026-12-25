from rest_framework import serializers
from .models import Clue


class ClueSerializer(serializers.ModelSerializer):

    class Meta:
        model = Clue
        fields = '__all__'