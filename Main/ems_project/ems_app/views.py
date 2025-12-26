from django.shortcuts import render

# Create your views here.
# from django.shortcuts import render

def home(request): return render(request, 'home.html')
def about(request): return render(request, 'about.html')
def features(request): return render(request, 'features.html')
def contact(request): return render(request, 'contact.html')
def login_view(request):return render(request, 'login.html')
def create_profile_view(request):return render(request, 'create_profile.html')
def forgot_pass(request):return render(request, 'forgot_pass.html')
def conf_pass(request):return render(request, 'conf_pass.html')