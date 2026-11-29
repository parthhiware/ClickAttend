from django.urls import path
from .views import LoginAPIView, LogoutAPIView
from .utils import RefreshTokenAPIView

urlpatterns = [
    path('auth/login/', LoginAPIView.as_view(), name='token_obtain_pair'),
    path('auth/refresh_token/', RefreshTokenAPIView.as_view(), name='token_refresh'),
    path('auth/logout/', LogoutAPIView.as_view(), name='token_blacklist')
]
