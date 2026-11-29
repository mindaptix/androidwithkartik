"""Theme colour grade for the journey photos.

Pipeline per photo:
  HEIC/JPEG -> (sips) full-res JPEG -> upright (EXIF) -> resize to 2000px long side
  -> mild auto-contrast -> split tone (indigo shadows, warm cream highlights)
  -> +saturation -> soft vignette -> light sharpen -> JPEG q88, no metadata.

usage: python3 grade.py <map.txt> <out_dir> <tmp_dir>
map.txt lines: <source path>|<output file name>
"""

import os
import subprocess
import sys

import numpy as np
from PIL import Image, ImageEnhance, ImageFilter, ImageOps

LONG_SIDE = 2000
SHADOW = np.array([27, 26, 70], dtype=np.float32) / 255.0  # #1b1a46 deep indigo
HIGHLIGHT = np.array([255, 236, 205], dtype=np.float32) / 255.0  # warm cream
SPLIT_STRENGTH = 0.14
VIGNETTE = 0.22


def load(src: str, tmp: str) -> Image.Image:
    ext = os.path.splitext(src)[1].lower()
    if ext in (".heic", ".heif"):
        out = os.path.join(tmp, os.path.basename(src) + ".jpg")
        subprocess.run(
            ["sips", "-s", "format", "jpeg", "-s", "formatOptions", "100", src, "--out", out],
            check=True,
            capture_output=True,
        )
        src = out
    im = Image.open(src)
    im = ImageOps.exif_transpose(im)
    return im.convert("RGB")


def grade(im: Image.Image) -> Image.Image:
    w, h = im.size
    scale = LONG_SIDE / max(w, h)
    if scale < 1:
        im = im.resize((round(w * scale), round(h * scale)), Image.LANCZOS)

    im = ImageOps.autocontrast(im, cutoff=0.4)

    a = np.asarray(im).astype(np.float32) / 255.0
    lum = (0.299 * a[..., 0] + 0.587 * a[..., 1] + 0.114 * a[..., 2])[..., None]
    shadow_w = np.clip(1.0 - lum * 1.6, 0, 1) * SPLIT_STRENGTH
    high_w = np.clip((lum - 0.55) * 2.2, 0, 1) * SPLIT_STRENGTH
    a = a * (1 - shadow_w) + SHADOW * shadow_w
    a = a * (1 - high_w) + HIGHLIGHT * high_w

    # soft elliptical vignette
    hh, ww = a.shape[:2]
    yy, xx = np.mgrid[0:hh, 0:ww].astype(np.float32)
    d = np.sqrt(((xx - ww / 2) / (ww / 2)) ** 2 + ((yy - hh / 2) / (hh / 2)) ** 2)
    v = 1 - VIGNETTE * np.clip((d - 0.55) / 0.85, 0, 1) ** 1.6
    a = a * v[..., None]

    im = Image.fromarray(np.clip(a * 255, 0, 255).astype(np.uint8))
    im = ImageEnhance.Color(im).enhance(1.1)
    im = ImageEnhance.Contrast(im).enhance(1.04)
    im = im.filter(ImageFilter.UnsharpMask(radius=1.2, percent=60, threshold=2))
    return im


def main() -> None:
    map_path, out_dir, tmp = sys.argv[1:4]
    os.makedirs(out_dir, exist_ok=True)
    os.makedirs(tmp, exist_ok=True)
    with open(map_path) as f:
        for line in f:
            line = line.strip()
            if not line:
                continue
            src, dst = line.split("|")
            im = grade(load(src, tmp))
            out = os.path.join(out_dir, dst)
            # Saving a fresh image drops EXIF/GPS.
            im.save(out, "JPEG", quality=88, optimize=True, progressive=True)
            print(f"{dst}: {im.size[0]}x{im.size[1]} {os.path.getsize(out) // 1024}KB")


if __name__ == "__main__":
    main()
