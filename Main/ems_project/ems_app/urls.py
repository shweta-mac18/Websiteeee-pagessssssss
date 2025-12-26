from django.urls import path
from . import views

urlpatterns = [
    path('', views.home, name='home'),
    path('about/', views.about, name='about'),
    path('features/', views.features, name='features'),
    path('contact/', views.contact, name='contact'),
    path('login/', views.login_view, name='login'),
    path('create-profile/', views.create_profile_view, name='create_profile'),
    path('forgot_pass/', views.forgot_pass, name='forgot_pass'), 
    path('conf_pass/', views.conf_pass, name='conf_pass'),
]