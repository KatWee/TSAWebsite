from django.conf import settings
from django.db import models
from django.contrib.auth.models import AbstractUser, BaseUserManager

# Create your models here.

class TSAUserManager(BaseUserManager):
    def create_user(self, email, password=None, **extra_fields):
        if not email:
            raise ValueError('The Email must be set')
        email = self.normalize_email(email)
        email = email.lower()
        user = self.model(email=email, **extra_fields)
        user.set_password(password)
        user.save(using=self._db)
        return user

    def create_superuser(self, email, password, **extra_fields):
        extra_fields.setdefault('is_staff', True)
        extra_fields.setdefault('is_superuser', True)
        extra_fields.setdefault('is_active', True)
        if extra_fields.get('is_staff') is not True:
            raise ValueError('Superuser must have is_staff=True.')
        if extra_fields.get('is_superuser') is not True:
            raise ValueError('Superuser must have is_superuser=True.')
        return self.create_user(email, password, **extra_fields)

class Universities(models.Model):
    name = models.CharField(max_length=10)
    fullname = models.CharField(max_length=100)
    club = models.CharField(max_length=50,null=True, blank=True)
    email = models.EmailField(unique=True,null=True, blank=True)

    def __str__(self):
        return self.name 

class TSAUser(AbstractUser):
    username = None
    email = models.EmailField("email address", unique=True)
    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = []

    objects = TSAUserManager()

    preferred_name = models.CharField(max_length=50,null=True, blank=True)
    uni = models.ForeignKey("Universities", on_delete=models.CASCADE, null=True, blank=True)
    pay_evidence = models.ImageField(upload_to='payments/',null=True, blank=True)
    picture = models.ImageField(upload_to='profile_pics/',null=True, blank=True)

    class Type(models.TextChoices):
        TSA = "1", "A member of an affiliated university society"
        STUDENT = "2", "A student but not a member of an affiliated university society"
        OTHER = "3", "Others"

    class Status(models.TextChoices):
        ACTIVE = "1", "Active member"
        PENDING = "2", "Waiting for approve"
        DECLINED = "3", "Declined"
        EXPIRED = "4", "Membership expired"

    class Role(models.TextChoices):
        TSA_ADMIN = "1", "Admin of TSA"
        UNI_ADMIN = "2", "Admin of affiliated university society"
        MEMBER = "3", "TSA Member"
        GUEST = "4", "User"

    type = models.CharField(max_length=1, choices=Type.choices, default=Type.TSA,)
    status = models.CharField(max_length=1, choices=Status.choices, default=Status.PENDING,)
    role = models.CharField(max_length=1, choices=Role.choices, default=Role.GUEST,)

    @property
    def display_name(self):
        if self.preferred_name:
            return self.preferred_name
        if self.first_name:
            return self.first_name
        return self.email

    def __str__(self):
        if self.uni:
            if self.preferred_name:
                return f"{self.preferred_name} {self.uni.name}".strip()
            else: 
                return f"{self.first_name} {self.uni.name}".strip()
        else:
            return f"{self.first_name} {self.last_name}".strip()
