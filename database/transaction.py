from django.db import models
from .mapping import DepartmentSubject
from .master import Student


class AttendanceSession(models.Model):
    department_subject = models.ForeignKey(
        DepartmentSubject, on_delete=models.CASCADE, db_column="department_subject"
    )
    date = models.DateField()

    class Meta:
        db_table = "attendancesession"


class AttendanceRecord(models.Model):
    student = models.ForeignKey(
        Student, on_delete=models.CASCADE, db_column="student_id"
    )
    status = models.CharField(max_length=50)
    session = models.ForeignKey(
        AttendanceSession, on_delete=models.CASCADE, db_column="session_id"
    )

    class Meta:
        db_table = "attendancerecord"