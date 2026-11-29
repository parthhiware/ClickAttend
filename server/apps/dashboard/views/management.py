from ..serializers.management import StudentRegisterSerializer, TeacherRegisterSerializer, StudentUpadateSerializer, TeacherUpadateSerializer
from database.models import Student, Teacher, Department, Subject, DepartmentSubject
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.shortcuts import get_object_or_404
from rest_framework.exceptions import ValidationError
from rest_framework.permissions import AllowAny
from apps.user.authentication import IsManagement

class UsersManagingAPIView(APIView):

    permission_classes = [IsManagement]

    def get(self,request):
    
            if request.data['role'] == "STUDENT":
                roll_no = request.data['roll_no']
    
                student = Student.objects.get(
                    roll_no=roll_no
                )
                return Response({student})
    
            elif request.data['role'] == "TEACHER":
                email = request.data['email']
    
                teacher = Teacher.objects.get(
                    email=email
                )
                return Response({teacher})

    def post(self, request):
        
        if request.data['role'] == "STUDENT":

            serializer = StudentRegisterSerializer(data=request.data)

            if serializer.is_valid():

                student = serializer.save()

                return Response({
                    "message": "Student registered successfully",
                    "student": {
                        "name": student.name,
                        "prn": student.roll_no
                    }
                }, status=status.HTTP_201_CREATED)

            return Response(
                serializer.errors,
                status=status.HTTP_400_BAD_REQUEST
            )
        elif request.data['role'] == "TEACHER":

            serializer = TeacherRegisterSerializer(data=request.data)

            if serializer.is_valid():

                teacher = serializer.save()

                return Response({
                    "message": "Teacher registered successfully",
                    "teacher": {
                        "name": teacher.name
                    }
                }, status=status.HTTP_201_CREATED)

            return Response(
                serializer.errors,
                status=status.HTTP_400_BAD_REQUEST
            )

    def patch(self, request):

        if request.data.get('role') == "STUDENT":

            student_id = request.data.get('student_id')

            if not student_id:
                raise ValidationError({
                    "student_id": "Student ID is required"
                })

            student = get_object_or_404(
                Student.objects.select_related('user', 'department'),
                id=student_id
            )

            data = request.data.copy()
            data.pop('role', None)
            data.pop('student_id', None)

            serializer = StudentUpadateSerializer(
                instance=student,
                data=data,
                partial=True
            )

            serializer.is_valid(raise_exception=True)

            student = serializer.save()

            return Response({
                "message": "Student updated successfully"
            }, status=status.HTTP_200_OK)

        elif request.data.get('role') == "TEACHER":

            teacher_id = request.data.get('teacher_id')

            if not teacher_id:
                raise ValidationError({
                    "teacher_id": "Teacher ID is required"
                })

            teacher = get_object_or_404(
                Teacher.objects.select_related('user', 'department'),
                id=teacher_id
            )

            data = request.data.copy()
            data.pop('role', None)
            data.pop('teacher_id', None)

            serializer = TeacherUpadateSerializer(
                instance=teacher,
                data=data,
                partial=True
            )

            serializer.is_valid(raise_exception=True)

            teacher = serializer.save()

            return Response({
                "message": "Teacher updated successfully"
            }, status=status.HTTP_200_OK)

        else:
            raise ValidationError({
                "role": "Role must be STUDENT or TEACHER"
            })
            
    def delete(self,request):

            if request.data['role'] == "STUDENT":    

                student = Student.objects.get(student_id=request.data['id'])
                student.user.delete()
                return Response(
                    {"message": "Student deleted successfully"},
                    status=status.HTTP_200_OK
                    )
            
            elif request.data['role'] == "TEACHER":
                teacher = Teacher.objects.get(teacher_id=request.data['id'])
                teacher.user.delete()
                return Response(
                    {
                        "message": "Teacher deleted successfully"},
                        status=status.HTTP_200_OK
                )

class DepartmentSubjectLinkAPIView(APIView):

    permission_classes = [IsManagement]

    def get(self,request):
        ''' 
        send data for dropdow
        '''

        departments = list(Department.objects.values("id", "name"))
        subjects = list(Subject.objects.values("id", "name"))

        return Response({
            "departments": departments,
            "subjects": subjects,
        })

    def post(self,request):
        ''' 
        to create linking between subject and department.
        it accept input as {department_id : [subject_id,......]}
        '''

        dept_sub = request.data

        department_subject_objects = []

        for dept_id, subject_ids in dept_sub.items():

            for sub_id in subject_ids:

                department_subject_objects.append(
                    DepartmentSubject(
                        department_id=dept_id,
                        subject_id=sub_id
                    )
                )

        DepartmentSubject.objects.bulk_create(department_subject_objects)

class AddDepartmentAndSubjectsAPIView(APIView):

    permission_classes = [IsManagement]

    def post(self,request):

        if request.data['to_add'] == "DEPARTMENT":
            department_name = request.data['name']

            department = Department.objects.create(
                name=department_name
            )

            return Response({
                "message": "Department created successfully",
                "name": department.name
            }, status=status.HTTP_201_CREATED)

        elif request.data['to_add'] == "SUBJECT":
            subject_name = request.data['name']

            subject = Subject.objects.create(
                name = subject_name
            )

            return Response({
                "message": "Department created successfully",
                "name": subject.name
            }, status=status.HTTP_201_CREATED)

    