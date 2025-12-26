from django.urls import path
from . import views

urlpatterns = [
    path('', views.dashboard, name='dashboard'),   # default page
    path('attendance/', views.attendance, name='attendance'),
    path('performance/', views.performance, name='performance'),
    path('tasks/', views.tasks, name='tasks'),
    path('salary/', views.salary, name='salary'),
    path('leave/', views.leave, name='leave'),
    path('chatbot/', views.chatbot, name='chatbot'),
    path('profile/', views.profile, name='profile'),
]
