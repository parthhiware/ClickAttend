import bcrypt
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken
from .models import User
from django.conf import settings
from rest_framework_simplejwt.exceptions import TokenError

class LoginAPIView(APIView):

    def post(self, request):

        email = request.data.get("email")
        password = request.data.get("password")

        if not email or not password:
            return Response(
                {"error": "Both email and password are required"},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            user = User.objects.get(email=email)
            print(user.password)

        except User.DoesNotExist:
            return Response(
                {"error": "Invalid email or password"},
                status=status.HTTP_401_UNAUTHORIZED
            )

        try:
            is_valid = bcrypt.checkpw(
                password.encode("utf-8"),
                user.password.encode("utf-8")
            )
        except ValueError:
            return Response(
                {"error": "Invalid password"},
                status=status.HTTP_401_UNAUTHORIZED
            )

        if not is_valid:
            return Response(
                {"error": "Invalid email or password"},
                status=status.HTTP_401_UNAUTHORIZED
            )

        # Generate JWT tokens
        refresh = RefreshToken()
        refresh["user_id"] = user.id

        refresh_lifetime = settings.SIMPLE_JWT[
            'REFRESH_TOKEN_LIFETIME'
        ]

        response = Response({
            "message": "Login successful",
            "access_token": str(refresh.access_token),
            "user_data": {
                "id": user.id,
                "email": user.email,
                "role": user.role
            }
        }, status=status.HTTP_200_OK)

        # Store refresh token in HTTP-only cookie
        response.set_cookie(
            key="refresh_token",
            value=str(refresh),
            httponly=True,
            secure=not settings.DEBUG,
            samesite="Lax",
            max_age=int(refresh_lifetime.total_seconds())
        )

        return response

class LogoutAPIView(APIView):

    def post(self, request):

        refresh_token = request.COOKIES.get("refresh_token")

        response = Response(
            {"message": "Logout successful"},
            status=status.HTTP_200_OK
        )

        if refresh_token:
            try:
                token = RefreshToken(refresh_token)
                token.blacklist()

            except TokenError:
                pass

        response.delete_cookie(
            key="refresh_token",
            path="/"
        )

        return response

