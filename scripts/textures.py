# One-off: print-grain textures (mask for heavy type, overlay for photos). Run with Pillow.
import random, math
from PIL import Image, ImageDraw, ImageFilter
random.seed(7)
S = 480
# 1) Type mask: opaque with worn specks + hairline cracks (alpha 0 = ink missing)
m = Image.new("L", (S, S), 255); d = ImageDraw.Draw(m)
for _ in range(1500):
    x, y = random.random()*S, random.random()*S; r = random.choice([.4,.5,.6,.7,.8,1,1.4])
    d.ellipse((x-r, y-r, x+r, y+r), fill=random.randint(105, 215))
for _ in range(7):
    x, y = random.random()*S, random.random()*S; a = random.random()*math.pi
    pts = [(x, y)]
    for k in range(random.randint(6, 16)):
        a += random.uniform(-.5, .5); x += math.cos(a)*random.uniform(4, 11); y += math.sin(a)*random.uniform(4, 11); pts.append((x, y))
    d.line(pts, fill=random.randint(120, 200), width=1)
m = m.filter(ImageFilter.GaussianBlur(.35))
out = Image.new("LA", (S, S)); out.putdata([(0, a) for a in m.getdata()]); out.save("site/assets/img/wear.webp", quality=82, method=6)
# 2) Photo/paper grain overlay: neutral noise around mid-grey
g = Image.effect_noise((256, 256), 38).point(lambda v: max(0, min(255, v)))
ga = Image.merge("LA", (g, Image.new("L", (256, 256), 60))); ga.crop((0,0,160,160)).save("site/assets/img/grain.webp", quality=60, method=6)
print("ok")
