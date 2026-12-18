import json
from hashlib import sha256

from django.conf import settings
from django.core.cache import cache
from django.http import FileResponse, JsonResponse
from django.shortcuts import render
from django.middleware.csrf import get_token
from django.views.decorators.csrf import ensure_csrf_cookie
from django.views.decorators.http import require_GET, require_POST

from .forms import MessageForm


@require_GET
def health(request):
    return JsonResponse({"status": "ok"})


@require_GET
def portfolio(request):
    with (settings.BASE_DIR / "portfolio.json").open(encoding="utf-8") as file:
        return JsonResponse(json.load(file))


@require_GET
@ensure_csrf_cookie
def csrf_token(request):
    response = JsonResponse({"csrfToken": get_token(request)})
    response["Cache-Control"] = "no-store"
    return response


@require_POST
def create_message(request):
    if request.content_type != "application/json":
        return JsonResponse({"error": "Send a JSON request."}, status=415)

    # A per-process limit for local deployments. Use a shared cache in production.
    address = request.META.get("REMOTE_ADDR", "unknown")
    key = "contact:" + sha256(address.encode()).hexdigest()
    if cache.add(key, 1, timeout=900):
        count = 1
    else:
        try:
            count = cache.incr(key)
        except ValueError:
            cache.set(key, 1, timeout=900)
            count = 1
    if count > 10:
        return JsonResponse({"error": "Too many requests. Try again later."}, status=429)

    try:
        data = json.loads(request.body)
    except (ValueError, UnicodeDecodeError):
        return JsonResponse({"error": "Invalid JSON."}, status=400)
    if not isinstance(data, dict) or not all(
        isinstance(data.get(field), str) for field in ("name", "email", "message")
    ):
        return JsonResponse({"error": "Name, email and message are required."}, status=400)

    form = MessageForm(data)
    if not form.is_valid():
        return JsonResponse({"error": "Enter a valid name, email and message of 10–5000 characters."}, status=400)
    if len(form.cleaned_data["name"]) < 2:
        return JsonResponse({"error": "Your name must contain at least two characters."}, status=400)
    form.save()
    return JsonResponse({"success": True}, status=201)


@require_GET
def home(request):
    if settings.ON_VERCEL:
        return render(request, "contact/home.html")
    index = settings.PROJECT_DIR / "dist" / "index.html"
    if index.is_file():
        return FileResponse(index.open("rb"), content_type="text/html")
    return JsonResponse({"message": "Django API is running. Start Vite for the React site."})
