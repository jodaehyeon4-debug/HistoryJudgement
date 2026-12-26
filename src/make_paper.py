"""한지와 책 비단 결 그림을 만들어 paper/ 에 넣음 (paper.css 가 build.py 를 거쳐 씀). python make_paper.py"""
import math, random
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

random.seed(7); rng = np.random.default_rng(7)


def noise(w, h, cell):
    """가장자리가 이어지는 부드러운 얼룩, -1~1"""
    gw, gh = max(2, w // cell), max(2, h // cell)
    g = (rng.random((gh, gw)) * 255).astype('uint8')
    im = Image.fromarray(np.tile(g, (3, 3))).resize((w * 3, h * 3), Image.BICUBIC).crop((w, h, w * 2, h * 2))
    return np.asarray(im, dtype='float32') / 127.5 - 1


def fibres(w, h, n, dark, a):
    """닥나무 섬유: 짧고 휘어진 실"""
    s = 2
    im = Image.new('L', (w * s, h * s), 0); d = ImageDraw.Draw(im)
    for _ in range(n):
        x, y, t = random.random() * w, random.random() * h, random.random() * math.tau
        pts = []
        for _ in range(random.randint(6, 26)):
            pts.append((x, y)); t += random.gauss(0, .22); x += math.cos(t) * 3; y += math.sin(t) * 3
        for ox in (-w, 0, w):
            for oy in (-h, 0, h):
                d.line([((px + ox) * s, (py + oy) * s) for px, py in pts], fill=random.randint(a // 3, a), width=random.choice((1, 1, 2)))
    return np.asarray(im.resize((w, h), Image.LANCZOS), dtype='float32') / 255 * (-1 if dark else 1)


def paper(w, h, base):
    L = noise(w, h, 90) * 3.2 + noise(w, h, 14) * 1.6 + rng.normal(0, 1.3, (h, w))
    L = L + fibres(w, h, w * h // 900, False, 200) * 17 + fibres(w, h, w * h // 2600, True, 170) * 26
    out = np.stack([np.clip(c + L * k, 0, 255) for c, k in zip(base, (1, 1.02, 1.12))], -1).astype('uint8')
    return Image.fromarray(out)


paper(420, 420, (240, 230, 207)).save('paper/hanji.webp', quality=82)

# 뜯긴 가장자리가 있는 종이 한 장 (border-image 로 아홉 칸 나누기)
W, H, S = 640, 420, 2
p = paper(W, H, (240, 230, 207)).convert('RGB')
m = Image.new('L', (W * S, H * S), 0)
def walk(n, amp):
    v, out = 0.0, []
    for _ in range(n):
        v = v * .86 + random.gauss(0, amp); out.append(v + random.gauss(0, amp * .5))
    return out
e = 7
top, bot, lef, rig = walk(W, .26), walk(W, .26), walk(H, .26), walk(H, .26)
poly = [(x, e + top[x]) for x in range(e, W - e)] + [(W - e + rig[y], y) for y in range(e, H - e)] + [(x, H - e + bot[x]) for x in range(W - e - 1, e, -1)] + [(e + lef[y], y) for y in range(H - e - 1, e, -1)]
ImageDraw.Draw(m).polygon([(x * S, y * S) for x, y in poly], fill=255)
m = m.resize((W, H), Image.LANCZOS)
inner = np.asarray(m.filter(ImageFilter.GaussianBlur(5)), dtype='float32') / 255
arr = np.asarray(p, dtype='float32')
edge = np.clip((1 - inner) * 1.1, 0, .24)[..., None]
arr = arr * (1 - edge) + np.array([150, 112, 66], dtype='float32') * edge
out = Image.fromarray(arr.astype('uint8')).convert('RGBA'); out.putalpha(m)
out.save('paper/sheet.webp', quality=86)

# 책 표지 비단 결 (회색, 색 위에 곱함)
c = 160
yy, xx = np.mgrid[0:c, 0:c]
weave = 232 + 10 * np.sin(xx * math.pi) + 9 * ((xx // 2 + yy // 2) % 2) + noise(c, c, 20) * 9 + rng.normal(0, 5, (c, c))
Image.fromarray(np.clip(weave, 0, 255).astype('uint8')).save('paper/cloth.webp', quality=80)
