# Generates photo-weight placeholder "room" images (PPM) so the perf test has realistic bytes.
# Converted to JPEG afterwards with macOS `sips`. No deps.
import random, sys, os

def room(path, w, h, wall, floor, seed):
    rnd = random.Random(seed)
    horizon = int(h * 0.68)
    desk_y, desk_x0, desk_x1 = int(h * 0.50), int(w * 0.30), int(w * 0.72)
    rows = []
    for y in range(h):
        base = wall if y < horizon else floor
        shade = 1 - 0.25 * (y / h)
        row = bytearray()
        for x in range(w):
            light = 1 + 0.18 * (1 - abs(x / w - 0.35) * 2)  # window light from the left
            r, g, b = (min(255, int(c * shade * light)) for c in base)
            if desk_y <= y <= desk_y + int(h * 0.025) and desk_x0 <= x <= desk_x1:  # desktop
                r, g, b = 70, 52, 40
            elif desk_y < y < horizon + int(h * 0.1) and (abs(x - desk_x0 - 30) < 8 or abs(x - desk_x1 + 30) < 8):  # legs
                r, g, b = 40, 40, 42
            n = rnd.randint(-9, 9)
            row += bytes((max(0, min(255, r + n)), max(0, min(255, g + n)), max(0, min(255, b + n))))
        rows.append(bytes(row))
    with open(path, "wb") as f:
        f.write(b"P6 %d %d 255\n" % (w, h))
        f.writelines(rows)

out = sys.argv[1]
os.makedirs(out, exist_ok=True)
specs = {
    "hero": (1600, 900, (214, 205, 192), (150, 120, 96)),
    "scene-home": (1200, 800, (226, 218, 204), (168, 136, 108)),
    "scene-corporate": (1200, 800, (205, 208, 210), (120, 120, 122)),
    "scene-executive": (1200, 800, (120, 96, 80), (70, 52, 42)),
    "scene-studio": (1200, 800, (60, 62, 68), (40, 40, 44)),
}
for i, (name, (w, h, wall, floor)) in enumerate(specs.items()):
    room(os.path.join(out, name + ".ppm"), w, h, wall, floor, i)
