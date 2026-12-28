
from django.shortcuts import render, redirect
from django.contrib.auth.decorators import user_passes_test


def home(request):
    return render(request, 'index.html')


def staff_required(user):
    return user.is_authenticated and user.is_staff


@user_passes_test(staff_required, login_url='/admin/')
def review_page(request):
    return render(request, 'review.html')
