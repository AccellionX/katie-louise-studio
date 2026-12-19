#!/usr/bin/env python3
"""Generate clearly labelled placeholder JPGs for the sales demo."""

from __future__ import annotations

import math
import os
import random
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parents[1]
MURALS = ROOT / "public" / "murals"
PRINTS = ROOT / "public" / "prints"
MURALS.mkdir(parents=True, exist_ok=True)
PRINTS.mkdir(parents=True, exist_ok=True)

FONT_CANDIDATES = [
    "/System/Library/Fonts/Supplemental/Georgia.ttf",
    "/System/Library/Fonts/Supplemental/Times New Roman.ttf",
    "/Library/Fonts/Georgia.ttf",
    "/System/Library/Fonts/Supplemental/Arial.ttf",
]


def font(size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    for path in FONT_CANDIDATES:
        if os.path.exists(path):
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def lerp(a: tuple[int, int, int], b: tuple[int, int, int], t: float) -> tuple[int, int, int]:
    return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))  # type: ignore[return-value]


def add_grain(img: Image.Image, amount: int = 18) -> Image.Image:
    rng = random.Random(hash(img.size) % 10_000)
    noise = Image.new("RGB", img.size)
    px = noise.load()
    w, h = img.size
    for y in range(0, h, 2):
        for x in range(0, w, 2):
            v = rng.randint(128 - amount, 128 + amount)
            px[x, y] = (v, v, v)
            if x + 1 < w:
                px[x + 1, y] = (v, v, v)
            if y + 1 < h:
                px[x, y + 1] = (v, v, v)
                if x + 1 < w:
                    px[x + 1, y + 1] = (v, v, v)
    return Image.blend(img, noise, 0.08)


def paint_mural(size: tuple[int, int], palette: list[tuple[int, int, int]], seed: int) -> Image.Image:
    rng = random.Random(seed)
    w, h = size
    img = Image.new("RGB", size, palette[0])
    draw = ImageDraw.Draw(img, "RGBA")

    for y in range(h):
        t = y / max(h - 1, 1)
        color = lerp(palette[0], palette[1], t)
        draw.line([(0, y), (w, y)], fill=color)

    for i in range(7):
        cx = rng.randint(-w // 8, w + w // 8)
        cy = rng.randint(-h // 8, h + h // 8)
        rx = rng.randint(w // 6, w // 2)
        ry = rng.randint(h // 6, h // 2)
        color = palette[(i + 2) % len(palette)]
        alpha = rng.randint(90, 170)
        draw.ellipse([cx - rx, cy - ry, cx + rx, cy + ry], fill=(*color, alpha))

    for i in range(5):
        y = int(h * (0.18 + i * 0.14) + rng.randint(-20, 20))
        thickness = rng.randint(18, 54)
        color = palette[(i + 3) % len(palette)]
        draw.rectangle([0, y, w, y + thickness], fill=(*color, 70))

    for i in range(18):
        x = rng.randint(0, w)
        y = rng.randint(0, h)
        r = rng.randint(8, 42)
        color = palette[rng.randint(0, len(palette) - 1)]
        draw.ellipse([x - r, y - r, x + r, y + r], fill=(*color, rng.randint(40, 120)))

    img = img.filter(ImageFilter.GaussianBlur(radius=1.2))
    return add_grain(img)


def paint_print(size: tuple[int, int], palette: list[tuple[int, int, int]], seed: int) -> Image.Image:
    rng = random.Random(seed)
    w, h = size
    img = Image.new("RGB", size, palette[0])
    draw = ImageDraw.Draw(img, "RGBA")

    for y in range(h):
        t = y / max(h - 1, 1)
        draw.line([(0, y), (w, y)], fill=lerp(palette[0], palette[1], t * 0.85))

    margin = int(min(w, h) * 0.08)
    draw.rectangle([margin, margin, w - margin, h - margin], outline=(*palette[2], 90), width=2)

    cx, cy = w // 2, int(h * 0.48)
    for i in range(6):
        r = int(min(w, h) * (0.12 + i * 0.07))
        color = palette[(i + 2) % len(palette)]
        draw.ellipse([cx - r, cy - r, cx + r, cy + r], outline=(*color, 140), width=rng.randint(6, 16))

    for i in range(10):
        x = rng.randint(margin, w - margin)
        y = rng.randint(margin, h - margin)
        r = rng.randint(10, 50)
        color = palette[rng.randint(2, len(palette) - 1)]
        draw.ellipse([x - r, y - r, x + r, y + r], fill=(*color, 80))

    return add_grain(img, 14)


def label(img: Image.Image, title: str, subtitle: str) -> Image.Image:
    draw = ImageDraw.Draw(img, "RGBA")
    w, h = img.size
    bar_h = max(72, h // 12)
    draw.rectangle([0, h - bar_h, w, h], fill=(18, 16, 14, 168))
    title_font = font(max(22, w // 42))
    sub_font = font(max(14, w // 70))
    draw.text((28, h - bar_h + 14), title, fill=(247, 244, 239, 240), font=title_font)
    draw.text((28, h - bar_h + 14 + max(26, w // 36)), subtitle, fill=(247, 244, 239, 190), font=sub_font)
    return img


def save_jpg(img: Image.Image, path: Path) -> None:
    img.convert("RGB").save(path, "JPEG", quality=86, optimize=True)


PALETTES = [
    [(196, 82, 42), (232, 176, 92), (42, 78, 92), (244, 232, 214), (90, 42, 48)],
    [(36, 74, 88), (196, 82, 42), (214, 196, 154), (28, 40, 48), (168, 92, 64)],
    [(88, 112, 78), (214, 186, 132), (196, 82, 42), (42, 56, 48), (232, 220, 198)],
    [(48, 46, 58), (196, 82, 42), (212, 168, 96), (232, 224, 214), (86, 64, 72)],
    [(168, 196, 188), (72, 108, 112), (232, 214, 196), (196, 82, 42), (48, 64, 70)],
    [(214, 154, 88), (72, 92, 128), (244, 228, 198), (196, 82, 42), (54, 48, 44)],
    [(42, 64, 78), (186, 92, 64), (214, 198, 164), (28, 32, 36), (120, 148, 132)],
    [(196, 82, 42), (88, 48, 44), (232, 196, 142), (44, 62, 58), (246, 236, 220)],
    [(64, 92, 78), (196, 82, 42), (214, 186, 120), (36, 42, 40), (232, 220, 200)],
    [(92, 128, 148), (232, 214, 190), (196, 82, 42), (48, 62, 72), (168, 92, 72)],
    [(214, 120, 78), (52, 78, 92), (244, 228, 204), (92, 48, 46), (168, 156, 120)],
    [(48, 56, 72), (196, 82, 42), (186, 168, 128), (236, 228, 216), (72, 96, 88)],
]


def blank_wall(size: tuple[int, int], seed: int) -> Image.Image:
    rng = random.Random(seed)
    w, h = size
    img = Image.new("RGB", size, (214, 208, 198))
    draw = ImageDraw.Draw(img)
    for y in range(h):
        shade = 208 + int(10 * math.sin(y / 18))
        draw.line([(0, y), (w, y)], fill=(shade, shade - 4, shade - 10))
    for _ in range(40):
        x = rng.randint(0, w)
        y = rng.randint(0, h)
        r = rng.randint(2, 8)
        v = rng.randint(180, 210)
        draw.ellipse([x, y, x + r, y + r], fill=(v, v - 4, v - 8))
    return add_grain(img, 12)


def main() -> None:
    mural_meta = [
        ("mural-01.jpg", "PLACEHOLDER mural-01.jpg", "Hero and case study: school arrival wall"),
        ("mural-02.jpg", "PLACEHOLDER mural-02.jpg", "Case study: civic laneway"),
        ("mural-03.jpg", "PLACEHOLDER mural-03.jpg", "Case study: hospitality courtyard"),
        ("mural-04.jpg", "PLACEHOLDER mural-04.jpg", "Schools sector mural"),
        ("mural-05.jpg", "PLACEHOLDER mural-05.jpg", "Councils sector mural"),
        ("mural-06.jpg", "PLACEHOLDER mural-06.jpg", "Hospitality sector mural"),
        ("mural-07.jpg", "PLACEHOLDER mural-07.jpg", "Corporate sector mural"),
        ("mural-08.jpg", "PLACEHOLDER mural-08.jpg", "Healthcare sector mural"),
        ("mural-09.jpg", "PLACEHOLDER mural-09.jpg", "Schools sector mural"),
        ("mural-10.jpg", "PLACEHOLDER mural-10.jpg", "Councils sector mural"),
        ("mural-11.jpg", "PLACEHOLDER mural-11.jpg", "Hospitality sector mural"),
        ("mural-12.jpg", "PLACEHOLDER mural-12.jpg", "Corporate sector mural"),
    ]

    for i, (name, title, subtitle) in enumerate(mural_meta):
        img = paint_mural((1800, 1120), PALETTES[i % len(PALETTES)], seed=100 + i)
        save_jpg(label(img, title, subtitle), MURALS / name)

    hero = paint_mural((2400, 1500), PALETTES[0], seed=7)
    save_jpg(label(hero, "PLACEHOLDER mural-hero.jpg", "Home hero mural. Replace with a full-bleed photo."), MURALS / "mural-hero.jpg")

    for n in range(1, 4):
        before = blank_wall((1800, 1120), seed=200 + n)
        save_jpg(label(before, f"PLACEHOLDER mural-0{n}-before.jpg", "Unpainted wall, before"), MURALS / f"mural-0{n}-before.jpg")
        after = paint_mural((1800, 1120), PALETTES[n - 1], seed=100 + n - 1)
        save_jpg(label(after, f"PLACEHOLDER mural-0{n}-after.jpg", "Finished mural, after"), MURALS / f"mural-0{n}-after.jpg")
        for g in range(1, 5):
            gal = paint_mural((1600, 1100), PALETTES[(n + g) % len(PALETTES)], seed=300 + n * 10 + g)
            save_jpg(
                label(gal, f"PLACEHOLDER mural-0{n}-gallery-0{g}.jpg", f"Case study {n} gallery image {g}"),
                MURALS / f"mural-0{n}-gallery-0{g}.jpg",
            )

    process_labels = [
        "Studio sketch and colour study",
        "Concept artwork on paper",
        "Painting on site",
        "Finished wall detail",
    ]
    for i, text in enumerate(process_labels, start=1):
        img = paint_mural((1600, 1100), PALETTES[(i + 3) % len(PALETTES)], seed=400 + i)
        save_jpg(label(img, f"PLACEHOLDER process-0{i}.jpg", text), MURALS / f"process-0{i}.jpg")

    portrait = paint_print((1200, 1500), PALETTES[1], seed=501)
    save_jpg(label(portrait, "PLACEHOLDER about-portrait.jpg", "Portrait placeholder for About"), MURALS / "about-portrait.jpg")

    print_titles = [
        ("print-01.jpg", "Coastal study"),
        ("print-02.jpg", "Garden study"),
        ("print-03.jpg", "Colour field"),
        ("print-04.jpg", "Northern light"),
        ("print-05.jpg", "Harbour wash"),
        ("print-06.jpg", "Leaf and tide"),
        ("print-07.jpg", "Warm ochre"),
        ("print-08.jpg", "Quiet reef"),
    ]
    for i, (name, theme) in enumerate(print_titles):
        img = paint_print((1200, 1500), PALETTES[(i + 2) % len(PALETTES)], seed=600 + i)
        save_jpg(label(img, f"PLACEHOLDER {name}", f"Fine art print: {theme}"), PRINTS / name)
        detail = paint_print((1200, 1500), PALETTES[(i + 4) % len(PALETTES)], seed=700 + i)
        save_jpg(label(detail, f"PLACEHOLDER {name.replace('.jpg', '-detail.jpg')}", f"Detail of {theme}"), PRINTS / name.replace(".jpg", "-detail.jpg"))

    og = paint_mural((1200, 630), PALETTES[0], seed=9)
    save_jpg(label(og, "KATIE LOUISE ART", "Placeholder Open Graph image"), MURALS / "og-default.jpg")

    print("Generated placeholder images.")


if __name__ == "__main__":
    main()
