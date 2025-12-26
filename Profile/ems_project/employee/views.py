# Create your views here.
from django.shortcuts import render

def profile_view(request):
    return render(request, 'employee/profile.html')
