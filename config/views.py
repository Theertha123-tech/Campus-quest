
from django.shortcuts import render
from django.contrib.auth.decorators import user_passes_test


def home(request):
    return render(request, 'index.html')


def reviewer_required(user):
    return (
        user.is_authenticated
        and (
            user.is_staff
            or user.groups.filter(name='Judges').exists()
        )
    )


@user_passes_test(reviewer_required, login_url='/judge/login/')
def review_page(request):
    return render(request, 'review.html')
