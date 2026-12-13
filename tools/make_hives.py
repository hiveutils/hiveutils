"""Builds src/js/skinart.js, the hive drawn behind the slots, from the skin icons in public/img/skin.

Each icon is a render of the hive seen at an angle. The back wall and the floor are flattened
face-on and the middle of the wall is repeated to reach 50 slots. Then the outlines are traced into
sharp paths and the colours measured, so the site can draw each hive crisply at any size.  Needs Pillow.
"""
import json
import math
import re
from pathlib import Path
from PIL import Image, ImageChops, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SKINS = ROOT / "public/img/skin"
S = 8  # the icons are 128px; work at 8x

# corners in icon pixels: wall = top left, bottom left, bottom right, top right; floor likewise, back edge first
SHAPES = {
    "basic": {"wall": [(14, 6), (21.5, 77), (82, 66.5), (85, 6)], "floor": [(22, 78), (47, 119), (115, 98), (81.5, 67.5)]},
    "wavy": {"wall": [(12, 5), (22, 79), (81, 64.5), (83, 5)], "floor": [(23, 80), (50, 123), (119, 97), (80, 65.5)]},
    "icy": {"wall": [(6, 0), (19.5, 83), (77, 70), (83, 0)], "floor": [(20, 84), (44, 127), (121, 108), (76, 71)]},
}
WIDTH, WALL, FLOOR = 600, 960, 210


def silhouette(icon):
    """The icon without its white sticker rim."""
    small = icon.getchannel("A").resize((256, 256), Image.BICUBIC).point(lambda a: 255 if a > 128 else 0)
    return small.filter(ImageFilter.MinFilter(15)).resize((128 * S, 128 * S), Image.BICUBIC)


def face(img, corners, size):
    return img.transform(size, Image.QUAD, [v * S for point in corners for v in point], Image.BICUBIC)


def smooth_middle(wall, key):
    """Replace the printed honeycomb by the plain wall beside it: blended, or for a pattern, repeated."""
    w, h = wall.size
    left, right = int(w * 0.17), int(w * 0.91)
    if key == "wavy-doodle":
        top = int(h * 0.14)
        strip = wall.crop((int(w * 0.05), top, left, h))
        for n, x in enumerate(range(left, right, strip.width)):
            piece = strip if n % 2 else strip.transpose(Image.FLIP_LEFT_RIGHT)
            wall.paste(piece.crop((0, 0, min(piece.width, right - x), piece.height)), (x, top))
        return wall
    if key.startswith("icy"):
        left, right = int(w * 0.25), int(w * 0.75)
    px = wall.load()
    for y in range(int(h * 0.14), h):
        a, b = px[left, y], px[right, y]
        if a[3] < 250 or b[3] < 250:  # beside a spike of the crown: take the solid side, or leave the row alone
            if max(a[3], b[3]) < 250:
                continue
            a = b = a if a[3] > b[3] else b
        for x in range(left, right):
            t = (x - left) / (right - left)
            px[x, y] = tuple(round(a[i] * (1 - t) + b[i] * t) for i in range(3)) + (px[x, y][3],)
    return wall


def whole_floor(floor):
    """The right of the floor runs out of the picture's face, so mirror the left half about the white pad."""
    centre = int(floor.width * 0.617)
    # level the pad first (it sits very slightly askew), so the two halves meet without a point
    floor = floor.transform(floor.size, Image.AFFINE, (1, 0, 0, 0.035, 1, -0.035 * centre), Image.BICUBIC)
    half = floor.crop((0, 0, centre, floor.height))
    both = Image.new("RGBA", (centre * 2, floor.height))
    both.paste(half, (0, 0))
    both.paste(half.transpose(Image.FLIP_LEFT_RIGHT), (centre, 0))
    return both.resize(floor.size, Image.LANCZOS)


def stretch_tall(wall, mid=(0.3, 0.7), flip=True):
    """Top and bottom as they are, the middle repeated (every other copy flipped, so the joins don't show)."""
    w, h = wall.size
    top, mid = wall.crop((0, 0, w, int(h * 0.5))), wall.crop((0, int(h * mid[0]), w, int(h * mid[1])))
    bottom = wall.crop((0, int(h * 0.55), w, h))
    tall = Image.new("RGBA", (w, WALL))
    tall.paste(top, (0, 0))
    y = top.height - 20
    turn = flip
    while y < WALL - bottom.height:
        piece = mid.transpose(Image.FLIP_TOP_BOTTOM) if flip and turn else mid
        fade = Image.new("L", piece.size, 255)
        for row in range(20):
            fade.paste(row * 255 // 20, (0, row, w, row + 1))
        layer = Image.new("RGBA", tall.size)
        layer.paste(piece, (0, y))
        cover = Image.new("L", tall.size)
        cover.paste(fade, (0, y))
        tall = Image.composite(layer, tall, ImageChops.multiply(cover, layer.getchannel("A")))
        y, turn = y + piece.height - 20, not turn
    end = Image.new("RGBA", tall.size)
    end.paste(bottom, (0, WALL - bottom.height))
    fade = Image.new("L", tall.size)
    start = WALL - bottom.height
    for row in range(40):
        fade.paste(row * 255 // 40, (0, start + row, w, start + row + 1))
    fade.paste(255, (0, start + 40, w, WALL))
    return Image.composite(end, tall, fade)


def trace(mask):
    """Outline of the biggest shape in a black and white picture, as a closed list of points (Moore tracing)."""
    w, h = mask.size
    px = mask.load()
    on = lambda x, y: 0 <= x < w and 0 <= y < h and px[x, y] > 127
    start = next((x, y) for y in range(h) for x in range(w) if on(x, y))
    steps = [(1, 0), (1, 1), (0, 1), (-1, 1), (-1, 0), (-1, -1), (0, -1), (1, -1)]
    pts, p, d = [start], start, 7
    for _ in range(w * h):
        for k in range(8):
            nd = (d + 5 + k) % 8
            q = (p[0] + steps[nd][0], p[1] + steps[nd][1])
            if on(*q):
                p, d = q, nd
                break
        if p == start:
            break
        pts.append(p)
    return pts


def smooth(pts, n=3):
    """Average each point with its neighbours, to take out the pixel steps."""
    m = len(pts)
    return [(sum(pts[(i + j) % m][0] for j in range(-n, n + 1)) / (2 * n + 1),
             sum(pts[(i + j) % m][1] for j in range(-n, n + 1)) / (2 * n + 1)) for i in range(m)]


def simplify(pts, eps):
    """Ramer-Douglas-Peucker: drop points that sit within eps of the line through their neighbours."""
    if len(pts) < 3:
        return pts
    (ax, ay), (bx, by) = pts[0], pts[-1]
    length = math.hypot(bx - ax, by - ay) or 1
    far, at = -1, 0
    for i in range(1, len(pts) - 1):
        dist = abs((bx - ax) * (ay - pts[i][1]) - (ax - pts[i][0]) * (by - ay)) / length
        if dist > far:
            far, at = dist, i
    if far <= eps:
        return [pts[0], pts[-1]]
    return simplify(pts[:at + 1], eps)[:-1] + simplify(pts[at:], eps)


def outline(alpha, box):
    """A path for the shape in alpha, fitted into box = (left, top, right, bottom) in board units."""
    small = alpha.resize((alpha.width // 4, alpha.height // 4), Image.BOX).point(lambda a: 255 if a > 127 else 0)
    pts = smooth(trace(small))
    half = len(pts) // 2
    pts = simplify(pts[:half + 1], 0.25) + simplify(pts[half:] + pts[:1], 0.25)[1:-1]
    l, t, r, b = box
    sx, sy = (r - l) / small.width, (b - t) / small.height
    return "M" + "L".join(f"{l + x * sx:.1f} {t + y * sy:.1f}" for x, y in pts) + "Z"


def colour(img, box):
    """Average colour of the solid pixels in box (fractions of the picture)."""
    w, h = img.size
    part = img.crop((int(box[0] * w), int(box[1] * h), int(box[2] * w), int(box[3] * h)))
    solid = [p for p in part.getdata() if p[3] > 250]
    return "#" + "".join(f"{round(sum(p[i] for p in solid) / len(solid)):02x}" for i in range(3))


def darker(hex_, t):
    return "#" + "".join(f"{round(int(hex_[i:i + 2], 16) * (1 - t)):02x}" for i in (1, 3, 5))


# where the hive sits on the board, in board units: the wall behind the slots, the floor below
LEFT, RIGHT, TOP, WALL_END, FLOOR_END, RIM = -100, 496, -38, 892, 1122, 14


PAD_RX, PAD_RY = 170, 58  # the pad is a wide oval in the middle of the base, a little over half the hive across
# one clean skin of each shape shows where the pad is in the icons; on white floors it cannot be told apart
REF = {"basic": "basic-blue", "wavy": "wavy-purple", "icy": "icy-crowned"}


def icon_pad(family):
    """Centre and radii of the white pad on the flattened floor of the family's reference skin."""
    icon = Image.open(SKINS / f"{REF[family]}-hive-skin.webp").convert("RGBA").resize((128 * S, 128 * S), Image.BICUBIC)
    icon.putalpha(silhouette(icon))
    floor = whole_floor(face(icon, SHAPES[family]["floor"], (WIDTH, FLOOR)))
    rgb = floor.load()
    low = 195 if family == "icy" else 215
    white = [(x, y) for x in range(0, floor.width, 2) for y in range(0, floor.height, 2)
             if rgb[x, y][3] > 250 and min(rgb[x, y][:3]) > low and max(rgb[x, y][:3]) - min(rgb[x, y][:3]) < 16]
    xs, ys = sorted(p[0] for p in white), sorted(p[1] for p in white)
    return (xs[2] + xs[-3]) / 2, (ys[2] + ys[-3]) / 2, (xs[-3] - xs[2]) / 2, (ys[-3] - ys[2]) / 2


def main():
    art = {}
    for path in sorted(SKINS.glob("*.webp")):
        key = path.name.replace("-hive-skin.webp", "")
        shape = SHAPES[key.split("-")[0]]
        icon = Image.open(path).convert("RGBA").resize((128 * S, 128 * S), Image.BICUBIC)
        # the colour of the printed slots, for the site's own empty slots
        patch = Image.open(path).convert("RGB").resize((128, 128)).crop((40, 34, 66, 60))
        slot = "#%02x%02x%02x" % patch.resize((1, 1), Image.BOX).getpixel((0, 0))
        icon.putalpha(silhouette(icon))
        flat = face(icon, shape["wall"], (WIDTH, WIDTH))
        icy = key.startswith("icy")
        wall = stretch_tall(flat, (0.5, 0.56), False) if icy else stretch_tall(flat)
        top = TOP - 130 if icy else TOP
        floor = whole_floor(face(icon, shape["floor"], (WIDTH, FLOOR)))
        # the wall's shading, read beside the printed honeycomb, top to bottom
        sides = lambda y0, y1: colour(flat, (0.04, y0, 0.15, y1)) if key != "icy-crowned" else colour(flat, (0.18, y0, 0.26, y1))
        shades = [sides(0.12, 0.2), sides(0.45, 0.55), sides(0.82, 0.9)]
        ground = colour(floor.crop((0, 0, int(floor.width * 0.2), floor.height)), (0, 0.1, 1, 0.6))
        # the white pad: its shading comes from the icon, its place from the floor it sits on
        cx, cy, rx, ry = icon_pad(key.split("-")[0])
        pad_mid = colour(floor, ((cx - rx * .3) / floor.width, (cy - ry * .3) / floor.height, (cx + rx * .3) / floor.width, (cy + ry * .3) / floor.height))
        pad_edge = colour(floor, ((cx - rx) / floor.width, (cy - ry * .2) / floor.height, (cx - rx * .8) / floor.width, (cy + ry * .2) / floor.height))
        ground_path = outline(floor.getchannel("A"), (LEFT, WALL_END, RIGHT, FLOOR_END))
        nums = [float(v) for v in re.findall(r"-?[0-9.]+", ground_path)]
        x0, x1, y0, y1 = min(nums[::2]), max(nums[::2]), min(nums[1::2]), max(nums[1::2])
        art[key] = {
            "wall": outline(wall.getchannel("A"), (LEFT, top, RIGHT, WALL_END + 30)), "top": top,
            "floor": ground_path,
            "shades": shades, "ground": ground, "slot": slot,
            "pad": [round((x0 + x1) / 2, 1), round((y0 + y1) / 2, 1), PAD_RX, PAD_RY, pad_mid, pad_edge],
        }
        print(key, slot, shades, ground)
    js = ("/* Made by tools/make_hives.py from the skin icons: each hive's outline, traced, and its colours, measured. */\n"
          f"const SKINART={json.dumps(art, separators=(',', ':'))};\n")
    (ROOT / "src/js/skinart.js").write_text(js, encoding="utf-8")


if __name__ == "__main__":
    main()
