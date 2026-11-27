"""Pack recorded case frames into one atlas for the hero memory wall.

Usage (from website/): python3 scripts/build-memory-atlas.py
Writes public/memory-wall/atlas.webp (phones), atlas-hd.webp (desktop, 4x the pixels)
and src/data/memoryWall.json.
Frame file names are "<sequence>-<unix time>.jpg"; CODa was recorded in
Austin, so the label shows local time (UTC-6), matching the case replays.
"""
import json, glob, os, random
from datetime import datetime, timedelta, timezone
from PIL import Image, ImageEnhance

TILE_W, TILE_H, COLS, ROWS = 128, 96, 16, 8
frames = sorted(p for p in glob.glob("public/cases/*.jpg") if "-" in os.path.basename(p))
random.Random(7).shuffle(frames)
frames = frames[: COLS * ROWS]
HD = 2
atlas = Image.new("RGB", (TILE_W * COLS, TILE_H * ROWS), (6, 9, 13))
atlas_hd = Image.new("RGB", (TILE_W * HD * COLS, TILE_H * HD * ROWS), (6, 9, 13))
tiles = []
for i, path in enumerate(frames):
    im = Image.open(path).convert("RGB")
    w, h = im.size
    target = TILE_W / TILE_H
    if w / h > target:
        nw = int(h * target); im = im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    else:
        nh = int(w / target); im = im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh))
    im = ImageEnhance.Color(im).enhance(.8)
    atlas_hd.paste(im.resize((TILE_W * HD, TILE_H * HD), Image.LANCZOS), ((i % COLS) * TILE_W * HD, (i // COLS) * TILE_H * HD))
    atlas.paste(im.resize((TILE_W, TILE_H), Image.LANCZOS), ((i % COLS) * TILE_W, (i // COLS) * TILE_H))
    stamp = float(os.path.basename(path).split("-", 1)[1][:-4])
    local = datetime.fromtimestamp(stamp, timezone.utc) + timedelta(hours=-6)
    tiles.append(local.strftime("%H:%M:%S"))
os.makedirs("public/memory-wall", exist_ok=True)
atlas.save("public/memory-wall/atlas.webp", "WEBP", quality=52, method=6)
atlas_hd.save("public/memory-wall/atlas-hd.webp", "WEBP", quality=60, method=6)
json.dump({"tileWidth": TILE_W, "tileHeight": TILE_H, "columns": COLS, "rows": ROWS, "times": tiles},
          open("src/data/memoryWall.json", "w"), indent=0)
print(len(tiles), "tiles", os.path.getsize("public/memory-wall/atlas.webp") // 1024, "KB,", os.path.getsize("public/memory-wall/atlas-hd.webp") // 1024, "KB hd")
