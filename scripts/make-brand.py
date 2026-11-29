"""Generate AndroidWithKartik brand assets.

Outputs
  public/brand/awk-mark.png        1024px photo mark (transparent): portrait in a green
                                   ring with two antennae, so the circle reads as a droid head
  public/brand/awk-lockup.png      mark + "AndroidWithKartik.com" wordmark (preview / sharing)
  src/app/icon.png                 512px simple mark (green head, antennae, "K") for tabs
  src/app/apple-icon.png           180px photo mark on dark background
  src/app/favicon.ico              16/32/48px simple mark

usage (from the repo root): python3 scripts/make-brand.py
"""

import os
import sys

from PIL import Image, ImageDraw, ImageFont, ImageOps

sys.path.insert(0, os.path.dirname(__file__))
import importlib.util

spec = importlib.util.spec_from_file_location("grade", os.path.join(os.path.dirname(__file__), "grade-photos.py"))
grade_mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(grade_mod)

GREEN = (61, 220, 132, 255)
INK = (4, 20, 11, 255)
DARK = (11, 16, 23, 255)
PORTRAIT = "public/kartik-setia.png"
FONT_BOLD = "/System/Library/Fonts/Supplemental/Arial Bold.ttf"
FONT_ITALIC = "/System/Library/Fonts/Supplemental/Georgia Italic.ttf"


def antenna(draw: ImageDraw.ImageDraw, start, end, width, color):
    draw.line([start, end], fill=color, width=width)
    r = width // 2
    for (x, y) in (start, end):
        draw.ellipse([x - r, y - r, x + r, y + r], fill=color)


def photo_mark(size: int = 1024) -> Image.Image:
    s = size / 1024
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    cx, cy = 512 * s, 580 * s
    outer, inner = 420 * s, 384 * s

    # antennae
    w = int(40 * s)
    antenna(d, (cx - 230 * s, cy - 330 * s), (cx - 330 * s, cy - 500 * s), w, GREEN)
    antenna(d, (cx + 230 * s, cy - 330 * s), (cx + 330 * s, cy - 500 * s), w, GREEN)

    # ring
    d.ellipse([cx - outer, cy - outer, cx + outer, cy + outer], fill=GREEN)

    # portrait, colour graded to the theme, cropped to the face
    p = ImageOps.exif_transpose(Image.open(PORTRAIT)).convert("RGB")
    pw, ph = p.size
    box = (int(pw * 0.1), int(ph * 0.02), int(pw * 0.9), int(ph * 0.82))
    p = p.crop(box)
    grade_mod.VIGNETTE = 0
    grade_mod.LONG_SIDE = 2000
    p = grade_mod.grade(p)
    d_in = int(inner * 2)
    p = p.resize((d_in, d_in), Image.LANCZOS)
    mask = Image.new("L", (d_in, d_in), 0)
    ImageDraw.Draw(mask).ellipse([0, 0, d_in - 1, d_in - 1], fill=255)
    im.paste(p, (int(cx - inner), int(cy - inner)), mask)
    return im


def simple_mark(size: int = 512, bg=None) -> Image.Image:
    s = size / 512
    im = Image.new("RGBA", (size, size), bg or (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    cx, cy, r = 256 * s, 300 * s, 196 * s
    w = int(30 * s)
    antenna(d, (cx - 110 * s, cy - 150 * s), (cx - 160 * s, cy - 250 * s), w, GREEN)
    antenna(d, (cx + 110 * s, cy - 150 * s), (cx + 160 * s, cy - 250 * s), w, GREEN)
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=GREEN)
    font = ImageFont.truetype(FONT_BOLD, int(250 * s))
    d.text((cx, cy + 8 * s), "K", font=font, fill=INK, anchor="mm")
    return im


def lockup(mark: Image.Image) -> Image.Image:
    W, H = 2200, 560
    im = Image.new("RGBA", (W, H), DARK)
    m = mark.resize((460, 460), Image.LANCZOS)
    im.alpha_composite(m, (60, 40))
    d = ImageDraw.Draw(im)
    bold = ImageFont.truetype(FONT_BOLD, 150)
    ital = ImageFont.truetype(FONT_ITALIC, 150)
    dotcom = ImageFont.truetype(FONT_BOLD, 80)
    small = ImageFont.truetype(FONT_BOLD, 52)
    x, y = 570, 310
    d.text((x, y), "Android", font=bold, fill=(255, 255, 255, 255), anchor="ls")
    x += d.textlength("Android", font=bold) + 14
    d.text((x, y), "with", font=ital, fill=GREEN, anchor="ls")
    x += d.textlength("with", font=ital) + 14
    d.text((x, y), "Kartik", font=bold, fill=(255, 255, 255, 255), anchor="ls")
    x += d.textlength("Kartik", font=bold) + 6
    d.text((x, y), ".com", font=dotcom, fill=(152, 163, 179, 255), anchor="ls")
    d.text((576, 410), "Senior Android Engineer  ·  Kotlin  ·  Jetpack Compose", font=small, fill=(152, 163, 179, 255), anchor="ls")
    return im


def main() -> None:
    os.makedirs("public/brand", exist_ok=True)
    mark = photo_mark(1024)
    mark.save("public/brand/awk-mark.png", optimize=True)
    lockup(mark).convert("RGB").save("public/brand/awk-lockup.png", optimize=True)

    simple_mark(512).save("src/app/icon.png", optimize=True)

    apple = Image.new("RGBA", (180, 180), DARK)
    apple.alpha_composite(photo_mark(180))
    apple.convert("RGB").save("src/app/apple-icon.png", optimize=True)

    fav = simple_mark(256)
    fav.save("src/app/favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
    print("brand assets written")


if __name__ == "__main__":
    main()
