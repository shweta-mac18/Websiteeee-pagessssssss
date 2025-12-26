from django.urls import path
from . import views

urlpatterns = [
    path('', views.dashboard, name='hr_dashboard'),
    path('profile/', views.profile, name='profile'),
    path('attendance/', views.attendance, name='attendance'),
    path('modify_attendance/', views.modify_attendance, name='modify_attendance'),
    path('leave_approval/', views.leave_approval, name='leave_approval'),
    path('salary/', views.salary, name='salary'),
    path('chatbot/', views.chatbot, name='salary'),
]
