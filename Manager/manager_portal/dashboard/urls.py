from django.urls import path
from .views import manager_dashboard
from . import views

urlpatterns = [
    path('', manager_dashboard, name='manager_dashboard'),
    path('attendance/', views.attendance, name='attendance'),
    path('leave/', views.leave, name='leave'),
    path('salary/', views.salary, name='salary'),
    path('tasks/', views.tasks, name='tasks'),
    path('performance/', views.performance, name='performance'),
    path('chatbot/', views.chatbot, name='chatbot'),
    path('profile/', views.profile, name='profile'),
]
