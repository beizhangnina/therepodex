#!/usr/bin/env python3
"""Render TheRepodex favicon, app icons and the Open Graph share image into site/.

One-off asset generator (outputs are committed; the daily build only copies them).
Needs Pillow + fontTools and three OFL font files in FONT_DIR:
  Fraunces.ttf, Fraunces-Italic.ttf (google/fonts ofl/fraunces variable fonts), JetBrainsMono.ttf
plus Geist (any Geist-Regular.ttf / Geist-Medium.ttf on the system, default ~/Library/Fonts).

  python3 scripts/make-images.py /path/to/font-dir
"""
import io
import os
import sys

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = os.path.join(ROOT, "site")
FONT_DIR = sys.argv[1] if len(sys.argv) > 1 else "/tmp/rdx-fonts"
GEIST_DIR = os.path.expanduser("~/Library/Fonts")

PAPER, PAPER_DEEP, INK, INK2, MUTED, RULE, ACCENT = "#F3F0E8", "#EAE5D9", "#17150F", "#3F3B33", "#6B665B", "#D8D2C4", "#B4431A"
CATS = ["GTM", "Design", "Build", "Video", "Game"]


def instance(name, **axes):
    """Static TTF bytes of a variable font at the given axes (matches the site's CSS settings)."""
    font = TTFont(os.path.join(FONT_DIR, name))
    keep = {k: v for k, v in axes.items() if k in {a.axisTag for a in font["fvar"].axes}}
    static = instantiateVariableFont(font, keep)
    buf = io.BytesIO()
    static.save(buf)
    return buf.getvalue()


ROMAN = instance("Fraunces.ttf", opsz=144, wght=560, SOFT=0, WONK=0)
ITALIC = instance("Fraunces-Italic.ttf", opsz=144, wght=380, SOFT=0, WONK=0)
MONO = instance("JetBrainsMono.ttf", wght=500)


def pil(font_bytes, size):
    return ImageFont.truetype(io.BytesIO(font_bytes), size)


def geist(weight, size):
    return ImageFont.truetype(os.path.join(GEIST_DIR, f"Geist-{weight}.ttf"), size)


# ---------------------------------------------------------------- mark: ink square, paper "R", rust dot
def mark_png(size):
    img = Image.new("RGB", (size, size), INK)
    d = ImageDraw.Draw(img)
    f = pil(ROMAN, int(size * 0.74))
    l, t, r, b = d.textbbox((0, 0), "R", font=f)
    x = (size - (r - l)) / 2 - l - size * 0.04
    y = (size - (b - t)) / 2 - t
    d.text((x, y), "R", font=f, fill=PAPER)
    dot = size * 0.068
    cx, cy = x + r + size * 0.085, y + b - dot
    d.ellipse((cx - dot, cy - dot, cx + dot, cy + dot), fill=ACCENT)
    return img


def mark_svg():
    """Same mark as vector: the R is a path, so it renders without the font."""
    font = TTFont(io.BytesIO(ROMAN))
    gs = font.getGlyphSet()
    gname = font.getBestCmap()[ord("R")]
    upm = font["head"].unitsPerEm
    size = 512
    scale = size * 0.74 / upm
    glyph = gs[gname]
    # bounds of the outline in font units
    from fontTools.pens.boundsPen import BoundsPen
    bp = BoundsPen(gs)
    glyph.draw(bp)
    xmin, ymin, xmax, ymax = bp.bounds
    w, h = (xmax - xmin) * scale, (ymax - ymin) * scale
    ox = (size - w) / 2 - size * 0.04 - xmin * scale
    oy = (size + h) / 2 + ymin * scale  # baseline y in SVG space (y flipped)
    pen = SVGPathPen(gs)
    glyph.draw(TransformPen(pen, (scale, 0, 0, -scale, ox, oy)))
    dot = size * 0.068
    right = ox + xmax * scale
    cx, cy = right + size * 0.085, (size + h) / 2 - dot
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size} {size}">'
            f'<rect width="{size}" height="{size}" rx="{size * 0.18:.0f}" fill="{INK}"/>'
            f'<path fill="{PAPER}" d="{pen.getCommands()}"/>'
            f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{dot:.1f}" fill="{ACCENT}"/></svg>\n')


# ---------------------------------------------------------------- Open Graph 1200x630
def og():
    W, H, M = 1200, 630, 80
    img = Image.new("RGB", (W, H), PAPER)
    d = ImageDraw.Draw(img)
    # wordmark: italic "The" + roman "Repodex", as on the site
    the, rep = pil(ITALIC, 132), pil(ROMAN, 132)
    y = 150
    d.text((M, y), "The", font=the, fill=INK, anchor="ls")
    x = M + d.textlength("The", font=the) + 3
    d.text((x, y), "Repodex", font=rep, fill=INK, anchor="ls")
    x += d.textlength("Repodex", font=rep) + 10
    d.ellipse((x, y - 22, x + 22, y), fill=ACCENT)
    # tagline
    tag = geist("Regular", 40)
    d.text((M, 232), "Hand-picked open-source GitHub repos", font=tag, fill=INK2)
    d.text((M, 284), "for builders and their agents.", font=tag, fill=INK2)
    # category row, in the site's numbered tab style
    d.line((M, 400, W - M, 400), fill=RULE, width=2)
    mono, name = pil(MONO, 20), pil(ROMAN, 46)
    colw = (W - 2 * M) / len(CATS)
    for i, c in enumerate(CATS):
        cx = M + i * colw
        if i:
            d.line((cx - 16, 418, cx - 16, 500), fill=RULE, width=2)
        d.text((cx, 440), f"{i + 1:02d}", font=mono, fill=MUTED, anchor="ls")
        d.text((cx, 496), c, font=name, fill=INK, anchor="ls")
    d.line((M, 520, W - M, 520), fill=RULE, width=2)
    foot = pil(MONO, 22)
    d.text((M, 572), "therepodex.com", font=foot, fill=INK, anchor="ls")
    d.text((W - M, 572), "Live stars · 30-day growth · MCP for agents", font=geist("Medium", 22), fill=MUTED, anchor="rs")
    return img


def save(img, rel, **kw):
    path = os.path.join(SITE, rel)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    img.save(path, **kw)
    print("wrote", rel, img.size)


if __name__ == "__main__":
    big = mark_png(1024)
    for s in (64, 128, 400, 512):
        save(big.resize((s, s), Image.LANCZOS), f"icon-{s}.png", optimize=True)
    save(big.resize((180, 180), Image.LANCZOS), "apple-touch-icon.png", optimize=True)
    big.resize((48, 48), Image.LANCZOS).save(os.path.join(SITE, "favicon.ico"), sizes=[(16, 16), (32, 32), (48, 48)])
    print("wrote favicon.ico")
    svg = mark_svg()
    for rel in ("favicon.svg", "icon.svg"):
        with open(os.path.join(SITE, rel), "w") as fh:
            fh.write(svg)
        print("wrote", rel)
    save(og(), "og/default.png", optimize=True)
