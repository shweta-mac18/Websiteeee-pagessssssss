# Create your views here.
from django.shortcuts import render

def manager_dashboard(request):
    return render(request, 'dashboard/manager_dashboard.html')

def attendance(request):
    return render(request, 'dashboard/attendance.html')

def leave(request):
    return render(request, 'dashboard/leave.html')

def salary(request):
    return render(request, 'dashboard/salary.html')

def tasks(request):
    return render(request, 'dashboard/tasks.html')

def performance(request):
    return render(request, 'dashboard/performance.html')

def chatbot(request):
    return render(request, 'dashboard/chatbot.html')

def profile(request):
    return render(request, 'dashboard/profile.html')