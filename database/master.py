from django.db import models

class User(models.Model):
    email = models.EmailField(max_length=255, unique=True)
    password = models.CharField(max_length=255)
    role = models.CharField(max_length=50)

    @property
    def is_authenticated(self): # this allows DRF's IsAuthenticated to recognize our custom user
        return True
    @property
    def is_anonymous(self):
        return False

    class Meta:
        db_table = "user"


class Department(models.Model):
    name = models.CharField(max_length=200)

    class Meta:
        db_table = "department"


class Subject(models.Model):
    name = models.CharField(max_length=200)

    class Meta:
        db_table = "subject"


class Student(models.Model):
    name = models.CharField(max_length=150)
    roll_no = models.IntegerField()
    user = models.ForeignKey(User, on_delete=models.CASCADE, db_column="user_id")
    department = models.ForeignKey(Department,on_delete=models.CASCADE, db_column="department_id")

    class Meta:
        db_table = "student"


class Teacher(models.Model):
    name = models.CharField(max_length=150)
    user = models.ForeignKey(User, on_delete=models.CASCADE, db_column="user_id")
    department = models.ForeignKey(Department,on_delete=models.CASCADE, db_column="department_id")

    class Meta:
        db_table = "teacher"


class Management(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, db_column="user_id")

    class Meta:
        db_table = "management"


class Year(models.Model):
    year = models.IntegerField()
    academic_year = models.CharField(max_length=10)

    class Meta:
        db_table = "year"

class Semester(models.Model):
    sem = models.CharField(max_length=4)
    start = models.DateField()
    end = models.DateField()
    year = models.ForeignKey(Year, on_delete=models.CASCADE, db_column='year_id')
    is_activate = models.BooleanField()

    class Meta:
        db_table = "semester"



