from django.urls import path
from . import views

urlpatterns = [
    path('', views.dashboard, name='dashboard'),
    path('employees/', views.employees, name='employees'),
    path('department/', views.department, name='department'),
    path('upload/', views.upload_document, name='upload'),
    path('chatbot/', views.chatbot, name='chatbot'),
    path('profile/', views.profile, name='profile'),
]