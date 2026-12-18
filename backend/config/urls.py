from django.contrib import admin
from django.urls import path

from contact import views

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/health/", views.health, name="health"),
    path("api/portfolio/", views.portfolio, name="portfolio"),
    path("api/csrf/", views.csrf_token, name="csrf-token"),
    path("api/messages/", views.create_message, name="create-message"),
    path("about/", views.home, name="about"),
    path("experience/", views.home, name="experience"),
    path("education/", views.home, name="education"),
    path("projects/", views.home, name="projects"),
    path("contact/", views.home, name="contact"),
    path("", views.home, name="home"),
]
