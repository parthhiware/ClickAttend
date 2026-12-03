from django.core.exceptions import ObjectDoesNotExist
from django.db.models import Prefetch
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from django.template.loader import render_to_string
from django.http import HttpResponse
from ..reports.students_attendance_pdf import generate_attendance_pdf
from django.db.models import Count, Q

from database.models import (
    AttendanceRecord,
    AttendanceSession,
    Department,
    DepartmentSubject,
    Student,
    StudentSubject,
    Subject,
    Teacher,
    Semester,
    TeacherSubject
)
from ..serializers.teacher import (
    AttendanceRecordSerializer,
    StudentAttendanceSerializer,
    StudentUpdateSerializer,
)

# from ..serializers.management import StudentRegisterSerializer

from apps.user.authentication import IsTeacher
# from rest_framework.permissions import AllowAny

class StudentsManagingAPIView(APIView):

    '''
    1. what about today's attendance when there is no present or absent in status to send, handle that.     -done
    2. need to change according to option change to more instead of attendance%
    '''

    permission_classes = [IsTeacher]

    def get(self, request, student_id=None):

        department_name = request.query_params.get("department")
        subject_name = request.query_params.get("subject")
        date = request.query_params.get("date")

        if not (department_name and subject_name and date):
            return Response(
                {"error": "query field missing"},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            department = Department.objects.get(name=department_name)
            subject = Subject.objects.get(name=subject_name)
            department_subject_id = DepartmentSubject.objects.get(
                department_id=department.id,
                subject_id=subject.id,
            )
            session = AttendanceSession.objects.filter(
                department_subject=department_subject_id,
                date=date,
            ).first()
        except ObjectDoesNotExist as exc:
            return Response(
                {"error": str(exc)},
                status=status.HTTP_404_NOT_FOUND,
            )

        if not session:

            # need to fetch students because if there is no attendance taken (in case of today's lecture) 
            # then we need to send list of students only wtihout "A" or "P"

            students = list(
                Student.objects.filter(
                studentsubject__department_subject = department_subject_id
            )
            .order_by("roll_no")
            .values("id", "name", "roll_no") # instead of creating seariliser i use values
            )
            return Response(
                {
                    "department_id": department.id,
                    "subject_id": subject.id,
                    "students": students,
                }
            )
        
        
        students = Student.objects.filter(
            studentsubject__department_subject=department_subject_id
        ).prefetch_related(
            Prefetch(
                "attendancerecord_set",
                queryset=AttendanceRecord.objects.filter(session=session),
                to_attr="today_attendance",
            )
        )

        result = []
        for student in students:
            attendance = (
                student.today_attendance[0] if student.today_attendance else None
            )
            result.append(
                {
                    "student_id": student.id,
                    "name": student.name,
                    "roll_no": student.roll_no,
                    "attendance": (
                        attendance.status
                        if attendance
                        else "not_marked"
                    ),
                }
            )

        serializer = StudentAttendanceSerializer(result, many=True)
        return Response(
            {
                "department_id": department.id,
                "subject_id": subject.id,
                "students": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


    def patch(self, request, student_id=None):

        if not student_id:
            return Response(
                {"error": "student_id is required"},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            student = Student.objects.get(id=student_id)
        except Student.DoesNotExist:
            return Response(
                {"error": "Student not found"},
                status=status.HTTP_404_NOT_FOUND,
            )

        serializer = StudentUpdateSerializer(
            student,
            data=request.data,
            partial=True,
        )
        if serializer.is_valid():
            serializer.save()
            return Response(
                {
                    "message": "Student updated successfully",
                    "data": serializer.data,
                },
                status=status.HTTP_200_OK,
            )

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class StudentsAttendanceMarkingAPIView(APIView):

    permission_classes = [IsTeacher]
    
    def post(self, request):
        presenty = request.data.get("presenty")

        if not isinstance(presenty, list):
            return Response(
                {"error": "'presenty' must be a list of attendance objects"},
                status=status.HTTP_400_BAD_REQUEST,
            )

        records = []
        for data in presenty:
            serializer = AttendanceRecordSerializer(data=data)
            serializer.is_valid(raise_exception=True)
            record = serializer.save()
            records.append(record)

        return Response(
            {
                "message": "Attendance marked successfully",
                "total_records": len(records),
            },
            status=status.HTTP_201_CREATED,
        )

class StudentDetailsAPIView(APIView):

    permission_classes = [IsTeacher]

    def get(self,request):

        student_id = request.query_params.get('student_id')
        department = request.query_params.get('department')
        subject = request.query_params.get('subject')

        if not student_id or not department or not subject:
            return Response({"error": "Student ID is required"}, status=status.HTTP_400_BAD_REQUEST)

        department = Department.objects.get(name=department)
        subject = Subject.objects.get(name=subject)
        department_subject_id = DepartmentSubject.objects.get(
            department_id=department.id,
            subject_id=subject.id,
        )

        current_sem = Semester.objects.get(is_activate=True)
        start_date = current_sem.start
        end_date = current_sem.end
        
        session_ids = list(
            AttendanceSession.objects.filter(
                department_subject=department_subject_id,
                date__range=[start_date, end_date]
            ).values_list("id", flat=True)
        )

        records = list(AttendanceRecord.objects.filter(
            student_id=student_id,
            session_id__in=session_ids
        ).values_list(
            "status",
            flat=True
        )
        )

        return Response(records, status=status.HTTP_200_OK)

class SendTeacherDataAPIView(APIView):

    permission_classes = [IsTeacher]

    def get(self, request):

        user_id = request.user.id

        teacher = Teacher.objects.select_related("department").filter(user_id=user_id).first()

        if not teacher:
            return Response({"error": "Teacher not found"}, status=404)

        subjects = list(
            TeacherSubject.objects.filter(
                teacher=teacher,
                department_subject__department=teacher.department,
            ).values_list("department_subject__subject__name", flat=True)
        )

        data = {teacher.department.name: subjects}
        return Response(data, status=status.HTTP_200_OK)
            
class AttendanceReportPDFAPIView(APIView):

    permission_classes = [IsTeacher]


    def get(self, request):

        # 1. Get data from frontend

        department_name = request.query_params.get("department_name")
        subject_name = request.query_params.get("subject_name")
        start_date = request.query_params.get("start_date", "")
        end_date = request.query_params.get("end_date", "")

        if not all([department_name, subject_name, start_date, end_date]):
            return Response(
                {"error": "All fields are required."},
                status=400
            )

        if start_date > end_date:
            return Response(
                {"error": "Start date cannot be greater than end date."},
                status=400
            )


        # 2. Get DepartmentSubject mapping

        department_subject = (
            DepartmentSubject.objects
            .select_related("department", "subject")
            .filter(
                department__name=department_name,
                subject__name=subject_name
            )
            .first()
        )

        if not department_subject:
            return Response(
                {"error": "Department and subject combination not found."},
                status=404
            )


        # 3. Get semester and academic year

        semester_obj = (
            Semester.objects
            .select_related("year")
            .filter(
                start__lte=start_date,
                end__gte=end_date
            )
            .first()
        )

        if not semester_obj:
            return Response(
                {"error": "No semester found for the selected date range."},
                status=404
            )

        semester = semester_obj.sem
        academic_year = semester_obj.year.academic_year


        # 4. Get all students enrolled in this subject

        student_subjects = (
            StudentSubject.objects
            .filter(department_subject=department_subject)
            .select_related("student")
            .order_by("student__roll_no")
        )

        student_ids = [
            item.student_id for item in student_subjects
        ]


        # 5. Get attendance sessions within date range

        sessions = AttendanceSession.objects.filter(
            department_subject=department_subject,
            date__range=(start_date, end_date)
        )

        total_sessions = sessions.count()


        # 6. Count present attendance for each student

        attendance_counts = (
            AttendanceRecord.objects
            .filter(
                session__in=sessions,
                student_id__in=student_ids
            )
            .values("student_id")
            .annotate(
                present_count=Count(
                    "session_id",
                    filter=Q(status__iexact="P"),
                    distinct=True
                )
            )
        )

        attendance_map = {
            item["student_id"]: item["present_count"]
            for item in attendance_counts
        }


        # 7. Prepare student data

        students = []

        for item in student_subjects:

            student = item.student

            present_count = attendance_map.get(student.id, 0)

            attendance_percentage = (
                round((present_count / total_sessions) * 100, 2)
                if total_sessions > 0 else 0
            )

            students.append({
                "name": student.name,
                "roll_no": student.roll_no,
                "attendance_percentage": attendance_percentage
            })


        # 8. Prepare template context

        context = {
            "academic_year": academic_year,
            "semester": semester,
            "department_name": department_name,
            "subject_name": subject_name,
            "start_date": start_date,
            "end_date": end_date,
            "students": students
        }


        # 9. Generate HTML

        pdf = generate_attendance_pdf(context)

        # 10. Return PDF response

        response = HttpResponse(
            pdf,
            content_type="application/pdf"
        )

        response["Content-Disposition"] = (
            'inline; filename="attendance_report.pdf"'
        )

        return response