"""Package the static site for hosting. Run from any directory."""
from pathlib import Path
import shutil
import zipfile
import os
import json
import re
import subprocess

root = Path(__file__).resolve().parent
node = os.environ.get("NODE_BINARY") or shutil.which("node")
if not node:
    raise RuntimeError("Node.js is required to build the portfolio.")
subprocess.run([node, str(root / "prerender.mjs")], check=True)
parts = []
for name in ("content", "render", "motion", "main"):
    source = (root / "modules" / (name + ".mjs")).read_text(encoding="utf-8")
    source = re.sub(r'^import .*?;\s*$', '', source, flags=re.M)
    source = re.sub(r'\bexport (?=(?:const|function)\b)', '', source)
    parts.append(source)
(root / "bundle.js").write_text("\n".join(parts), encoding="utf-8")
dist = root / "dist"
dist.mkdir(exist_ok=True)
assets = dist / "assets"
assets.mkdir(exist_ok=True)
for legacy in ("style.css", "app.js"):
    (dist / legacy).unlink(missing_ok=True)
for name in ("index.html",):
    shutil.copy2(root / name, dist / name)
shutil.copy2(root / "bundle.js", dist / "bundle.js")
html = (root / "index.template.html").read_text(encoding="utf-8")
sections = json.loads((root / "rendered-sections.json").read_text(encoding="utf-8"))
for id, markup in sections.items():
    pattern = r'(<div\b[^>]*\bid="' + re.escape(id) + r'"[^>]*>)(</div>)'
    html, count = re.subn(pattern, lambda m: m[1] + markup + m[2], html)
    if count != 1:
        raise RuntimeError("Could not populate section: " + id)
(dist / "index.html").write_text(html, encoding="utf-8")
(root / "index.html").write_text(html, encoding="utf-8")
for folder in ("styles", "modules"):
    if (root / folder).exists():
        shutil.copytree(root / folder, dist / folder, dirs_exist_ok=True)
for source in (root / "assets").iterdir():
    if source.suffix.lower() in {".webp", ".svg", ".pdf"}:
        shutil.copy2(source, assets / source.name)
(dist / ".nojekyll").touch()
with zipfile.ZipFile(root / "harish-portfolio-deploy.zip", "w", zipfile.ZIP_DEFLATED) as archive:
    for file in dist.rglob("*"):
        if file.is_file():
            archive.write(file, file.relative_to(dist))
print("Deployment folder:", dist)
