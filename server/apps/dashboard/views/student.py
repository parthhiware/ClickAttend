from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from database.models import Student, StudentSubject, Semester, AttendanceSession, AttendanceRecord
from apps.user.authentication import IsStudent
class IndividualSubjectsAttendanceAPIView(APIView):

    permission_classes = [IsStudent]

    def get(self, request):
        user = request.user
        student = Student.objects.get(user_id=user.id)

        department_subject_ids = list(
            StudentSubject.objects.filter(
                student_id=student.id
            ).values_list("department_subject_id", flat=True)
        )

        current_sem = Semester.objects.get(is_activate=True)

        session_ids = list(
            AttendanceSession.objects.filter(
                department_subject_id__in=department_subject_ids,
                date__range=[current_sem.start, current_sem.end]
            ).values_list("id", flat=True)
        )

        records = AttendanceRecord.objects.filter(
            student_id=student.id,
            session_id__in=session_ids
        ).values(
            "status",
            "session__department_subject__subject__name"
        ).order_by("session__date")

        attendance = {}
        for record in records:
            subject_name = record["session__department_subject__subject__name"]
            if subject_name not in attendance:
                attendance[subject_name] = []
            attendance[subject_name].append(record["status"])

        response_data = {
            "name": student.name,  # use user.get_full_name() if stored on the User model
            "prn": student.roll_no,
            "attendance": attendance,
        }

        return Response(response_data, status=status.HTTP_200_OK)