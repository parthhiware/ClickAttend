from django.urls import path
from .views.management import UsersManagingAPIView, AddDepartmentAndSubjectsAPIView, DepartmentSubjectLinkAPIView
from .views.teacher import StudentsManagingAPIView, StudentsAttendanceMarkingAPIView, StudentDetailsAPIView,SendTeacherDataAPIView
from .views.student import IndividualSubjectsAttendanceAPIView
from .views.teacher import AttendanceReportPDFAPIView

urlpatterns = [
    path("management/edit_users", UsersManagingAPIView.as_view(), name="student_crud"),
    path("teacher/student_details",StudentDetailsAPIView.as_view(),name="view_attendance"),
    path("teacher/students", StudentsManagingAPIView.as_view(), name="teacher_students"),
    path("teacher/<int:student_id>/edit_student", StudentsManagingAPIView.as_view(), name="teacher_crud"),
    path("teacher/mark_student_attendance", StudentsAttendanceMarkingAPIView.as_view(), name="mark_student_attendance"),
    path("teacher/teacher_subjects", SendTeacherDataAPIView.as_view(), name="send_teacher_subjects"),
    path("teacher/student_attendance_pdf", AttendanceReportPDFAPIView.as_view(), name="student_attendance_pdf"),
    path("student/", IndividualSubjectsAttendanceAPIView.as_view(), name="subject_subject_wise_attendance"),
    path("management/add_sub_dept/", AddDepartmentAndSubjectsAPIView.as_view(), name="add_sub_dept"),
    path("management/map_sub_dept/", DepartmentSubjectLinkAPIView.as_view(), name="map_sub_dept"),
]

