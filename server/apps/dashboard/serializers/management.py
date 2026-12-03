import bcrypt
from rest_framework import serializers
from database.models import User, Student, Teacher, Department, Subject, DepartmentSubject, StudentSubject, TeacherSubject

class StudentRegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(
        write_only=True,
        required=True,
    )
    name = serializers.CharField()
    roll_no = serializers.CharField()
    department_name = serializers.CharField()
    subject_names = serializers.ListField(child=serializers.CharField())

    class Meta:
        model = User
        fields = ['email', 'password', 'role', 'name', 'roll_no', 'department_name', 'subject_names']


    def validate_email(self, value):
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError("Email already registered")
        return value

    def create(self, validated_data):

        name = validated_data.pop('name')
        roll_no = validated_data.pop('roll_no')
        department_name = validated_data.pop('department_name')
        subject_names = validated_data.pop('subject_names')

        raw_password = validated_data['password'].encode('utf-8')
        hashed_password = bcrypt.hashpw(raw_password, bcrypt.gensalt()).decode('utf-8')
        validated_data['password'] = hashed_password

        user = User.objects.create(**validated_data)

        department_id = Department.objects.get( name = department_name)
        subjects = Subject.objects.filter(name__in=subject_names)
        subject_ids = list(subjects.values_list("id", flat=True))

        department_subject_ids = list(DepartmentSubject.objects.filter(subject_id__in=subject_ids).values_list("id", flat=True))
        
        student = Student.objects.create(
            name=name,
            roll_no=roll_no,
            user=user,
            department=department_id
        )

        student_id=student.id
        mappings = [StudentSubject(
            student_id=student_id,
            department_subject_id=mapping_id
        )
        for mapping_id in department_subject_ids
        ]
        StudentSubject.objects.bulk_create(mappings )

        return student
    
class TeacherRegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(
        write_only=True,
        required=True,
    )
    name = serializers.CharField()
    department_name = serializers.CharField()
    subject_names = serializers.ListField(child=serializers.CharField())

    class Meta:
        model = User
        fields = ['email', 'password', 'role', 'name', 'department_name', 'subject_names']


    def validate_email(self, value):
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError("Email already registered")
        return value

    def create(self, validated_data):

        name = validated_data.pop('name')
        department_name = validated_data.pop('department_name')
        subject_names = validated_data.pop('subject_names')

        try:
            department = Department.objects.get(name=department_name)
        except Department.DoesNotExist:
            raise serializers.ValidationError({
                "department_name": "Department not found"
            })

        department_subjects = list(
            DepartmentSubject.objects.filter(
                department=department,
                subject__name__in=subject_names,
            ).select_related("subject")
        )
        mapped_subject_names = {
            department_subject.subject.name
            for department_subject in department_subjects
        }
        # may not needed, can be removed if not required
        missing_subject_names = set(subject_names) - mapped_subject_names
        if missing_subject_names:
            raise serializers.ValidationError({
                "subject_names": (
                    "Subjects not mapped to this department: "
                    f"{sorted(missing_subject_names)}"
                )
            })

        raw_password = validated_data['password'].encode('utf-8')
        hashed_password = bcrypt.hashpw(raw_password, bcrypt.gensalt()).decode('utf-8')
        validated_data['password'] = hashed_password

        user = User.objects.create(**validated_data)

        teacher = Teacher.objects.create(
            name=name,
            user=user,
            department=department,
        )

        mappings = [
            TeacherSubject(
                teacher=teacher,
                department_subject=department_subject,
            )
            for department_subject in department_subjects
        ]
        TeacherSubject.objects.bulk_create(mappings)

        return teacher

class StudentUpadateSerializer(serializers.Serializer):

    name = serializers.CharField(required=False)
    roll_no = serializers.CharField(required=False)
    email = serializers.EmailField(required=False)
    password = serializers.CharField(
        write_only=True,
        required=False
    )
    department_name = serializers.CharField(required=False)

    subject_names = serializers.ListField(
        child=serializers.CharField(),
        required=False
    )

    def validate_email(self, value):

        if User.objects.filter(email=value).exclude(
            id=self.instance.user_id
        ).exists():
            raise serializers.ValidationError(
                "Email already registered"
            )

        return value

    def update(self, instance, validated_data):

        department_name = validated_data.get("department_name")
        subject_names = validated_data.get("subject_names")

        department = instance.department

        # Find department
        if department_name is not None:
            try:
                department = Department.objects.get(
                    name=department_name
                )
            except Department.DoesNotExist:
                raise serializers.ValidationError({
                    "department_name": "Department not found"
                })

        # Department change requires subject codes
        if department_name is not None and subject_names is None:
            raise serializers.ValidationError({
                "subject_names": "Subject names are required when changing department"
            })

        department_subjects = None

        # Find and validate subjects
        if subject_names is not None:

            department_subjects = list(
                DepartmentSubject.objects.filter(
                    department=department,
                    subject__name__in=subject_names
                ).select_related("subject")
            )

            found_names = {
                ds.subject.name
                for ds in department_subjects
            }

            missing_names = set(subject_names) - found_names

            if missing_names:
                raise serializers.ValidationError({
                    "subject_names": f"Invalid subject codes: {list(missing_names)}"
                })

        # Update student fields
        if "name" in validated_data:
            instance.name = validated_data["name"]

        if "roll_no" in validated_data:
            instance.roll_no = validated_data["roll_no"]

        if department_name is not None:
            instance.department = department

        instance.save()

        # Update user fields
        user = instance.user

        if "email" in validated_data:
            user.email = validated_data["email"]

        if "password" in validated_data:
            user.password = bcrypt.hashpw(
                validated_data["password"].encode("utf-8"),
                bcrypt.gensalt()
            ).decode("utf-8")

        user.save()

        # Replace student subjects
        if department_subjects is not None:

            StudentSubject.objects.filter(
                student=instance
            ).delete()

            mappings = [
                StudentSubject(
                    student=instance,
                    department_subject=ds
                )
                for ds in department_subjects
            ]

            StudentSubject.objects.bulk_create(mappings)

        return instance
    
class TeacherUpadateSerializer(serializers.Serializer):

    name = serializers.CharField(required=False)
    email = serializers.EmailField(required=False)
    password = serializers.CharField(
        write_only=True,
        required=False
    )
    department_name = serializers.CharField(required=False)

    subject_names = serializers.ListField(
        child=serializers.CharField(),
        required=False
    )

    def validate_email(self, value):

        if User.objects.filter(email=value).exclude(
            id=self.instance.user_id
        ).exists():
            raise serializers.ValidationError(
                "Email already registered"
            )

        return value

    def update(self, instance, validated_data):

        department_name = validated_data.get("department_name")
        subject_names = validated_data.get("subject_names")

        department = instance.department

        # Find department
        if department_name is not None:
            try:
                department = Department.objects.get(
                    name=department_name
                )
            except Department.DoesNotExist:
                raise serializers.ValidationError({
                    "department_name": "Department not found"
                })

        # Department change requires subject codes
        if department_name is not None and subject_names is None:
            raise serializers.ValidationError({
                "subject_names": "Subject names are required when changing department"
            })

        department_subjects = None

        # Find and validate subjects
        if subject_names is not None:

            department_subjects = list(
                DepartmentSubject.objects.filter(
                    department=department,
                    subject__name__in=subject_names
                ).select_related("subject")
            )

            found_names = {
                ds.subject.name
                for ds in department_subjects
            }

            missing_names = set(subject_names) - found_names

            if missing_names:
                raise serializers.ValidationError({
                    "subject_names": f"Invalid subject codes: {list(missing_names)}"
                })

        # Update teacher fields
        if "name" in validated_data:
            instance.name = validated_data["name"]

        if department_name is not None:
            instance.department = department

        instance.save()

        # Update user fields
        user = instance.user

        if "email" in validated_data:
            user.email = validated_data["email"]

        if "password" in validated_data:
            user.password = bcrypt.hashpw(
                validated_data["password"].encode("utf-8"),
                bcrypt.gensalt()
            ).decode("utf-8")

        user.save()

        # Replace teacher subjects
        if department_subjects is not None:

            TeacherSubject.objects.filter(
                teacher=instance
            ).delete()

            mappings = [
                TeacherSubject(
                    teacher=instance,
                    department_subject=ds
                )
                for ds in department_subjects
            ]

            TeacherSubject.objects.bulk_create(mappings)

        return instance

