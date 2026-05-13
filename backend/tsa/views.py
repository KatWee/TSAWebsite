from django.shortcuts import render
from rest_framework import generics
from .serializers import RegisterSerializer, UniSerializer
from rest_framework.permissions import AllowAny

from django.contrib.auth import get_user_model
from .models import Universities

# Create your views here.

User = get_user_model()

class CreateUserView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]

class CreateUniversityView(generics.CreateAPIView):
    queryset = Universities.objects.all()
    serializer_class = UniSerializer
    permission_classes = [AllowAny]