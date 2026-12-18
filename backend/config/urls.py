from django.contrib import admin
from django.urls import path
from django.views.generic import RedirectView

from contact import views

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/health/", views.health, name="health"),
    path("api/portfolio/", views.portfolio, name="portfolio"),
    path("api/csrf/", views.csrf_token, name="csrf-token"),
    path("api/messages/", views.create_message, name="create-message"),
    path("about/", RedirectView.as_view(url="/#/about", permanent=False), name="about"),
    path("experience/", RedirectView.as_view(url="/#/experience", permanent=False), name="experience"),
    path("education/", RedirectView.as_view(url="/#/education", permanent=False), name="education"),
    path("projects/", RedirectView.as_view(url="/#/projects", permanent=False), name="projects"),
    path("contact/", RedirectView.as_view(url="/#/contact", permanent=False), name="contact"),
    path("", views.home, name="home"),
]
