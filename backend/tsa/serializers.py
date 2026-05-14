from django.contrib.auth import get_user_model
from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from .models import Universities

User = get_user_model()

class MyTokenObtainPairSerializer(TokenObtainPairSerializer):
    username_field = User.USERNAME_FIELD

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields[self.username_field] = serializers.CharField()

    def validate(self, attrs):
        username = attrs.get(self.username_field)
        if isinstance(username, str):
            attrs[self.username_field] = username.lower()
        data = super().validate(attrs)
        data["display_name"] = self.user.display_name
        return data
    
    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        token["display_name"] = user.display_name
        return token

class UniSerializer(serializers.ModelSerializer):
    class Meta:
        model = Universities
        fields = ["name", "fullname", "club","email"]
    
class RegisterSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = [
            "id",
            "email",
            "password",
            "first_name",
            "last_name",
            "preferred_name",
            "type",
            "uni",
            "pay_evidence",
            "status",
            "picture",
            "role",
        ]
        extra_kwargs = {"password": {"write_only": True}}

    def create(self, validated_data):
        email = validated_data.pop('email')
        password = validated_data.pop('password')
        user = User.objects.create_user(email=email, password=password, **validated_data)
        return user