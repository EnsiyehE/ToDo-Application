from django.urls import path
from rest_framework.urlpatterns import format_suffix_patterns
from todos import views
from rest_framework.routers import DefaultRouter
from django.urls import path, include

router = DefaultRouter()
router.register(r"todos", views.TodoViewSet, basename="todo")
urlpatterns = [
    path("", include(router.urls)),
]