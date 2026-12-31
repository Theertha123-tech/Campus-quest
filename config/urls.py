
from django.contrib import admin
from django.urls import path, include
from django.views.generic import TemplateView

from . import views

urlpatterns = [
    path('admin/', admin.site.urls),

    # Homepage
    path('', views.home, name='home'),

    # Frontend pages
    path(
        'submit/',
        TemplateView.as_view(template_name='submit.html'),
        name='submit'
    ),

    path('review/', views.review_page, name='review'),

    path(
        'register/',
        TemplateView.as_view(template_name='register.html'),
        name='register'
    ),

    path(
        'login/',
        TemplateView.as_view(template_name='login.html'),
        name='login-page'
    ),

    # Judge login page
    path(
        'judge/login/',
        TemplateView.as_view(template_name='judge_login.html'),
        name='judge-login'
    ),

    # Backend APIs
    path('api/clues/', include('clues.urls')),
    path('api/teams/', include('teams.urls')),
    path('api/submissions/', include('submissions.urls')),
    path('api/leaderboard/', include('leaderboard.urls')),
    path('api/accounts/', include('accounts.urls')),
]
