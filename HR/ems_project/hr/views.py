from django.shortcuts import render

# Create your views here.
from django.shortcuts import render

def dashboard(request):
    return render(request, 'hr/dashboard.html')

def profile(request):
    return render(request, 'hr/profile.html')

def attendance(request):
    return render(request, 'hr/attendance.html')

def modify_attendance(request):
    return render(request, 'hr/modify_attendance.html')

def leave_approval(request):
    return render(request, 'hr/leave_approval.html')

def salary(request):
    return render(request, 'hr/salary.html')

def chatbot(request):
    return render(request, 'hr/chatbot.html')
