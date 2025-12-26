# Create your views here.
from django.shortcuts import render


# Dashboard page
def dashboard(request):
    return render(request, 'dashboard.html')


# Employees page
def employees(request):
    return render(request, 'employees.html')


# Manage Department page
def department(request):
    return render(request, 'department.html')


# Upload Document page
def upload_document(request):
    return render(request, 'upload_document.html')

def chatbot(request):
    return render(request, 'chatbot.html')

def profile(request):
    return render(request, 'profile.html')

