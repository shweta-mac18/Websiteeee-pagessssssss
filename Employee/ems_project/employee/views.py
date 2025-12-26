from django.shortcuts import render

def dashboard(request):
    return render(request, 'employee/dashboard.html')

def attendance(request):
    return render(request, 'employee/attendance.html')

def performance(request):
    return render(request, 'employee/performance.html')

def tasks(request):
    return render(request, 'employee/tasks.html')

def salary(request):
    return render(request, 'employee/salary.html')

def leave(request):
    return render(request, 'employee/leave.html')

def chatbot(request):
    return render(request, 'employee/chatbot.html')

def profile(request):
    return render(request, 'employee/profile.html')