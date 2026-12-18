import json
import runpy
from pathlib import Path

ROOT = Path(__file__).resolve().parent

config = json.loads(
    (ROOT / "project_config.json").read_text(encoding="utf-8")
)

application = (
    ROOT
    / config["export_directory"]
    / "web"
    / "app.py"
)

if not application.is_file():
    raise FileNotFoundError(application)

runpy.run_path(str(application), run_name="__main__")
