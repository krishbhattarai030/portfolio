"""Build React before Vercel collects Django static files."""
import os
from pathlib import Path
import shutil
import subprocess

ROOT = Path(__file__).resolve().parent.parent
NPM = shutil.which("npm")
if not NPM:
    raise RuntimeError("Node.js and npm are required to build the React frontend.")

env = os.environ.copy()
env["STATIC_HOST"] = "false"
env["VERCEL_FRONTEND_BUILD"] = "true"
if not (ROOT / "node_modules/esbuild").exists():
    subprocess.run([NPM, "ci"], cwd=ROOT, env=env, check=True)
subprocess.run([NPM, "run", "build"], cwd=ROOT, env=env, check=True)

destination = ROOT / "backend/contact/static/portfolio"
destination.mkdir(parents=True, exist_ok=True)
shutil.copytree(ROOT / "dist/assets", destination / "assets", dirs_exist_ok=True)
for filename in ("profile.png", "favicon.png"):
    shutil.copy2(ROOT / "dist" / filename, destination / filename)
