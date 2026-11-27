"""Lighter images for the first screen and the case filmstrips.

Usage (from website/): python3 scripts/compress-light-images.py
- public/hero-poster.webp: resized to 960 px wide, low quality (it shows for a moment)
- public/memory-wall/atlas.webp: rebuilt by build-memory-atlas.py at a smaller tile size
- public/cases/filmstrip-v3/<id>.jpg: 200 px wide, for filmstrip frames shown ~156 px wide
"""
import json, os
from PIL import Image

poster = Image.open("public/hero-poster.webp")
w, h = poster.size
if w > 960:
    poster = poster.resize((960, round(h * 960 / w)), Image.LANCZOS)
poster.save("public/hero-poster.webp", "WEBP", quality=34, alpha_quality=40, method=6)
print("poster", os.path.getsize("public/hero-poster.webp") // 1024, "KB")

selection = json.load(open("src/data/evidenceFilmstrip.json"))
os.makedirs("public/cases/filmstrip-v3", exist_ok=True)
total = 0
for strip in selection["cases"]:
    for frame in strip["frames"]:
        src = Image.open(f"public/cases/{frame['evidenceId']}.jpg").convert("RGB")
        sw, sh = src.size
        small = src.resize((200, round(sh * 200 / sw)), Image.LANCZOS)
        out = f"public/cases/filmstrip-v3/{frame['evidenceId']}.jpg"
        small.save(out, "JPEG", quality=52, optimize=True, progressive=True)
        total += os.path.getsize(out)
print("filmstrip-v3", total // 1024, "KB total")
