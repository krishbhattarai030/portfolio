# Krish Bhattarai Portfolio

React frontend and Django backend with SQLite. Django serves the site and API on the same origin.

## Setup on Windows

Install Node.js and Python 3.12 or 3.13. Open the project folder in VS Code.

In the first terminal run

```powershell
npm install
npm run dev
```

This builds the React files and watches for changes. Restart the watcher after changing files in `public` or `index.html`.

In a second terminal run

```powershell
python -m venv backend/.venv
.\backend\.venv\Scripts\python.exe -m pip install -r backend/requirements.txt
.\backend\.venv\Scripts\python.exe backend/manage.py migrate
.\backend\.venv\Scripts\python.exe backend/manage.py createsuperuser
.\backend\.venv\Scripts\python.exe backend/manage.py runserver
```

Open http://127.0.0.1:8000/ for the site and http://127.0.0.1:8000/admin/ to view contact messages. Sign in with your superuser account. Messages are stored in SQLite and are not emailed automatically.

## Project structure

```text
components/             React sections and contact form
App.jsx                 Main React application
main.jsx                React entry point
style.css               Shared styles
scripts/build.mjs       esbuild compilation and watch script
backend/
  manage.py             Django management commands
  config/               Django settings and URLs
  contact/              Contact model, API, admin and tests
  portfolio.json        Shared profile and project data
  requirements.txt      Python dependencies
public/profile.png      Profile photo
```

Edit `backend/portfolio.json` to update your profile. Add project objects with `title`, `description` and `url`, or experience objects with `title`, `organization`, `date` and `description`.

## API

- `GET /api/health/` returns service status.
- `GET /api/portfolio/` returns public profile data.
- `GET /api/csrf/` returns a CSRF token and sets the CSRF cookie.
- `POST /api/messages/` accepts JSON with name, email and message. Include the CSRF cookie and X-CSRFToken header.

Messages are available through authenticated Django admin. The API validates input and applies a per-process rate limit.

## Tests and production

```powershell
.\backend\.venv\Scripts\python.exe backend/manage.py test contact
npm run build
```

For hosting, run `npm run build`, then Django `migrate` and `collectstatic --noinput`. Serve `config.wsgi:application` from the backend directory using a production WSGI server with HTTPS.

Set `DJANGO_DEBUG=false`, a strong `DJANGO_SECRET_KEY`, and `DJANGO_ALLOWED_HOSTS` to your hostnames. Configure `DJANGO_CSRF_TRUSTED_ORIGINS` if required. Use a persistent database volume and a shared cache for rate limiting across multiple workers.

Your profile email and phone are public. Keep the database, secret key and admin credentials private.