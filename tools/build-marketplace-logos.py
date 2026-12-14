"""Build 432x432 Marketplace logos from the 1024px source images.

Light-background sources (some with a baked-in checkerboard): the background is
removed by matting (each edge pixel is unmixed against the nearest clean
background and symbol colours), the symbol is trimmed, scaled so its longer side
is 77% of the canvas, centred, and composited on white.

Mentor: the symbol sits on a flat dark tile inside a rounded square; the symbol
area is copied onto a full square of the tile colour, so no rounded corners show.

Usage: python build_logos.py <src_dir> <out_dir>
"""
import sys, os
import numpy as np
from PIL import Image

SRC, OUT = sys.argv[1], sys.argv[2]
CANVAS = 432
TARGET = 0.77  # symbol's longer side as a share of the canvas

LIGHT = {
    'change': 'Kindo Change Logo.jpg',
    'compliance': 'Kindo Compliance Logo.jpg',
    'governance': 'Kind_Gov_Logo.jpg',
    'legal': 'Kindo Legal Logo.jpg',
    'hr': 'Kindo HR Logo.jpg',
}


def shift(m, dy, dx):
    out = np.zeros_like(m)
    h, w = m.shape[:2]
    ys = slice(max(dy, 0), h + min(dy, 0)); yd = slice(max(-dy, 0), h + min(-dy, 0))
    xs = slice(max(dx, 0), w + min(dx, 0)); xd = slice(max(-dx, 0), w + min(-dx, 0))
    out[ys, xs] = m[yd, xd]
    return out


def erode(mask, r):
    m = mask.copy()
    for _ in range(r):
        n = m.copy()
        for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            n &= shift(m, dy, dx)
        m = n
    return m


def propagate(img, known, iters):
    """Fill unknown pixels with the average of known neighbours, growing outwards."""
    val = np.where(known[..., None], img, 0.0)
    k = known.astype(float)
    for _ in range(iters):
        s = np.zeros_like(val); c = np.zeros_like(k)
        for dy in (-1, 0, 1):
            for dx in (-1, 0, 1):
                s += shift(val * k[..., None], dy, dx)
                c += shift(k, dy, dx)
        newly = (k == 0) & (c > 0)
        val[newly] = s[newly] / c[newly][:, None]
        k[newly] = 1
    return val, k > 0


def matte(path):
    a = np.asarray(Image.open(path).convert('RGB')).astype(float)
    lum = a.mean(2)
    sat = a.max(2) - a.min(2)
    bg = (sat < 16) & (lum > 180)
    sym = ((sat > 45) | (lum < 135)) & ~bg
    bg_c, sym_c = erode(bg, 2), erode(sym, 2)
    B, _ = propagate(a, bg_c, 12)
    B[~(B.sum(2) > 0)] = 255.0
    S, s_known = propagate(a, sym_c, 12)
    d = S - B
    alpha = ((a - B) * d).sum(2) / np.maximum((d * d).sum(2), 1.0)
    alpha = np.clip(alpha, 0, 1)
    alpha[~s_known] = 0.0           # far from any symbol pixel: background
    alpha[bg_c] = 0.0
    alpha[sym_c] = 1.0
    colour = np.where(sym_c[..., None], a, S)
    rgba = np.dstack([colour, alpha * 255]).clip(0, 255).astype(np.uint8)
    return Image.fromarray(rgba, 'RGBA')


def place(rgba, bg_rgb):
    al = np.asarray(rgba)[..., 3]
    ys, xs = np.where(al > 25)
    box = (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)
    sym = rgba.crop(box)
    w, h = sym.size
    scale = TARGET * CANVAS / max(w, h)
    nw, nh = round(w * scale), round(h * scale)
    sym = sym.convert('RGBa').resize((nw, nh), Image.LANCZOS).convert('RGBA')
    canvas = Image.new('RGBA', (CANVAS, CANVAS), bg_rgb + (255,))
    canvas.alpha_composite(sym, ((CANVAS - nw) // 2, (CANVAS - nh) // 2))
    return canvas.convert('RGB'), sym, box


def mentor(path):
    a = np.asarray(Image.open(path).convert('RGB')).astype(float)
    tile = np.array([8.0, 20.0, 44.0])
    lum = a.mean(2)
    ys, xs = np.where(lum > 70)            # the bright symbol (glow core)
    x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
    pad = 28                              # keep the glow, stay inside the flat tile
    rx0, rx1, ry0, ry1 = x0 - pad, x1 + pad, y0 - pad, y1 + pad
    region = a[ry0:ry1 + 1, rx0:rx1 + 1]
    # feather the region's edge into the flat tile colour
    h, w = region.shape[:2]
    yy, xx = np.mgrid[0:h, 0:w]
    edge = np.minimum.reduce([yy, xx, h - 1 - yy, w - 1 - xx]).astype(float)
    f = np.clip(edge / pad, 0, 1)[..., None]
    region = region * f + tile * (1 - f)
    # scale so the symbol core's longer side is TARGET of the canvas
    core = max(x1 - x0 + 1, y1 - y0 + 1)
    scale = TARGET * CANVAS / core
    img = Image.fromarray(region.clip(0, 255).astype(np.uint8))
    nw, nh = round(w * scale), round(h * scale)
    img = img.resize((nw, nh), Image.LANCZOS)
    canvas = Image.new('RGB', (CANVAS, CANVAS), tuple(int(v) for v in tile))
    canvas.paste(img, ((CANVAS - nw) // 2, (CANVAS - nh) // 2))
    return canvas, (x0, y0, x1 + 1, y1 + 1)


os.makedirs(OUT, exist_ok=True)
for app, f in LIGHT.items():
    rgba = matte(os.path.join(SRC, f))
    rgba.save(os.path.join(OUT, f'{app}-matte.png'))   # transparent, for checks only
    out, sym, box = place(rgba, (255, 255, 255))
    out.save(os.path.join(OUT, f'{app}-432.png'), optimize=True)
    sym.save(os.path.join(OUT, f'{app}-symbol.png'))   # transparent, for dark checks
    print(app, 'source symbol box', box)
out, box = mentor(os.path.join(SRC, 'Mentor Logo.jpg'))
out.save(os.path.join(OUT, 'mentor-432.png'), optimize=True)
print('mentor source symbol box', box)
