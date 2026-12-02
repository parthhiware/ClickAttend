from rest_framework import serializers
from database.models import Student, DepartmentSubject, StudentSubject, AttendanceRecord, AttendanceSession

class StudentAttendanceSerializer(serializers.Serializer):
    
    student_id = serializers.IntegerField()
    name = serializers.CharField()
    roll_no = serializers.CharField()
    attendance = serializers.CharField()

# class StudentCreateSerializer(serializers.ModelSerializer):

#     department_id = serializers.IntegerField(write_only=True)
#     subject_id = serializers.IntegerField(write_only=True)

#     class Meta:
#         model = Student
#         fields = [
#             "id",
#             "name", 
#             "roll_no",
#             "department_id",
#             "subject_id"
#         ]

#     def create(self, validated_data):

#         department_id = validated_data.pop("department_id")
#         subject_id = validated_data.pop("subject_id")

#         # find department subject mapping
#         department_subject = DepartmentSubject.objects.get(
#             department_id=department_id,
#             subject_id=subject_id
#         )

#         # create student
#         student = Student.objects.create(
#             department_id=department_id,
#             **validated_data
#         )

#         # create student subject mapping
#         StudentSubject.objects.create(
#             student=student,
#             department_subject=department_subject
#         )

#         return student

class StudentUpdateSerializer(serializers.ModelSerializer):

    class Meta:
        model = Student
        fields = ["name", "roll_no"]    

class AttendanceRecordSerializer(serializers.ModelSerializer):

    department_id = serializers.IntegerField(write_only=True)
    subject_id = serializers.IntegerField(write_only=True)
    date = serializers.DateField(write_only=True)
    student_id = serializers.PrimaryKeyRelatedField(
        queryset=Student.objects.all(),
        source="student",
    )

    class Meta:
        model = AttendanceRecord
        fields = [
            "id", 
            "date",
            "department_id",
            "subject_id",
            "student_id",
            "status"
        ]

    def create(self, validated_data):

        department_id = validated_data.pop("department_id")
        subject_id = validated_data.pop("subject_id")
        date = validated_data.pop("date")

        # find department subject mapping
        department_subject = DepartmentSubject.objects.get(
            department_id=department_id,
            subject_id=subject_id
        )

        # find session 
        session, _ = AttendanceSession.objects.get_or_create(
            date=date,
            department_subject=department_subject,
        )
        # create attendance record
        record = AttendanceRecord.objects.create(
            session = session,
            **validated_data
        )
        
        return record

    