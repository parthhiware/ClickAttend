from django.db import models
from .master import Department, Student, Subject, Teacher


class DepartmentSubject(models.Model):
    department = models.ForeignKey(
        Department, on_delete=models.CASCADE, db_column="department_id"
    )
    subject = models.ForeignKey(
        Subject, on_delete=models.CASCADE, db_column="subject_id"
    )

    class Meta:
        db_table = "departmentsubject"


class StudentSubject(models.Model):
    student = models.ForeignKey(
        Student, on_delete=models.CASCADE, db_column="student_id"
    )
    department_subject = models.ForeignKey(
        DepartmentSubject, on_delete=models.CASCADE, db_column="department_subject"
    )

    class Meta:
        db_table = "studentsubject"


class TeacherSubject(models.Model):
    teacher = models.ForeignKey(
        Teacher, on_delete=models.CASCADE, db_column="teacher_id"
    )
    department_subject = models.ForeignKey(
        DepartmentSubject, on_delete=models.CASCADE, db_column="department_subject"
    )

    class Meta:
        db_table = "teachersubject"