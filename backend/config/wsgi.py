import os
import sys
from pathlib import Path

from django.core.wsgi import get_wsgi_application

# Vercel imports this file from the repository root.
backend_dir = str(Path(__file__).resolve().parent.parent)
if backend_dir not in sys.path:
    sys.path.insert(0, backend_dir)

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")
application = get_wsgi_application()
