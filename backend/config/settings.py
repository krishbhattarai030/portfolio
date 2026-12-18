import os
import secrets
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
PROJECT_DIR = BASE_DIR.parent

ON_VERCEL = os.environ.get("VERCEL") == "1"
DEBUG = False if ON_VERCEL else os.environ.get("DJANGO_DEBUG", "true").lower() == "true"
SECRET_KEY = os.environ.get("DJANGO_SECRET_KEY")
if not SECRET_KEY:
    if not DEBUG:
        raise RuntimeError("Set DJANGO_SECRET_KEY when DJANGO_DEBUG is false.")
    SECRET_KEY = "dev-only-" + secrets.token_urlsafe(48)

default_hosts = ["localhost", "127.0.0.1", "[::1]"]
if ON_VERCEL:
    default_hosts.append("krishbhattarai.vercel.app")

# Include only deployment hostnames provided by Vercel.
vercel_hosts = []
if ON_VERCEL:
    for variable in ("VERCEL_URL", "VERCEL_PROJECT_PRODUCTION_URL", "VERCEL_BRANCH_URL"):
        host = os.environ.get(variable, "").strip().lower()
        if host.endswith(".vercel.app") and host not in vercel_hosts:
            vercel_hosts.append(host)

configured_hosts = os.environ.get("DJANGO_ALLOWED_HOSTS", ",".join(default_hosts))
ALLOWED_HOSTS = list(dict.fromkeys(
    [host.strip() for host in configured_hosts.split(",") if host.strip()] + vercel_hosts
))

default_origins = (
    ["https://" + host for host in default_hosts if host.endswith(".vercel.app")]
    if ON_VERCEL
    else ["http://localhost:5173", "http://127.0.0.1:5173"] if DEBUG else []
)
configured_origins = os.environ.get("DJANGO_CSRF_TRUSTED_ORIGINS", ",".join(default_origins))
CSRF_TRUSTED_ORIGINS = list(dict.fromkeys(
    [origin.strip() for origin in configured_origins.split(",") if origin.strip()]
    + ["https://" + host for host in vercel_hosts]
))

INSTALLED_APPS = [
    "django.contrib.admin",
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.messages",
    "django.contrib.staticfiles",
    "contact",
]

MIDDLEWARE = [
    "django.middleware.security.SecurityMiddleware",
    "whitenoise.middleware.WhiteNoiseMiddleware",
    "django.contrib.sessions.middleware.SessionMiddleware",
    "django.middleware.common.CommonMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.contrib.auth.middleware.AuthenticationMiddleware",
    "django.contrib.messages.middleware.MessageMiddleware",
    "django.middleware.clickjacking.XFrameOptionsMiddleware",
]

ROOT_URLCONF = "config.urls"
WSGI_APPLICATION = "config.wsgi.application"
TEMPLATES = [{
    "BACKEND": "django.template.backends.django.DjangoTemplates",
    "DIRS": [],
    "APP_DIRS": True,
    "OPTIONS": {
        "context_processors": [
            "django.template.context_processors.request",
            "django.contrib.auth.context_processors.auth",
            "django.contrib.messages.context_processors.messages",
        ],
    },
}]

DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.sqlite3",
        "NAME": BASE_DIR / "db.sqlite3",
    },
}

AUTH_PASSWORD_VALIDATORS = [
    {"NAME": "django.contrib.auth.password_validation.UserAttributeSimilarityValidator"},
    {"NAME": "django.contrib.auth.password_validation.MinimumLengthValidator"},
    {"NAME": "django.contrib.auth.password_validation.CommonPasswordValidator"},
    {"NAME": "django.contrib.auth.password_validation.NumericPasswordValidator"},
]

LANGUAGE_CODE = "en-us"
TIME_ZONE = "Asia/Kathmandu"
USE_I18N = True
USE_TZ = True
STATIC_URL = "/static/"
STATIC_ROOT = BASE_DIR / "staticfiles"
WHITENOISE_ROOT = PROJECT_DIR / "dist"
DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"
DATA_UPLOAD_MAX_MEMORY_SIZE = 16 * 1024
SESSION_COOKIE_SECURE = not DEBUG
CSRF_COOKIE_SECURE = not DEBUG
SECURE_SSL_REDIRECT = not DEBUG and not ON_VERCEL
SECURE_HSTS_SECONDS = 0 if DEBUG else 31536000
SECURE_HSTS_INCLUDE_SUBDOMAINS = not DEBUG
