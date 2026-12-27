
from django.contrib import admin
from .models import StudentProfile


@admin.register(StudentProfile)
class StudentProfileAdmin(admin.ModelAdmin):
    list_display = ('full_name', 'user', 'team', 'is_team_leader')
    list_filter = ('is_team_leader', 'team')
    search_fields = ('full_name', 'user__username', 'team__name')
