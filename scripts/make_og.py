from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630
F = "/workspace/.fonts/NotoSansKR-w800.ttf"
FB = "/workspace/.fonts/NotoSansKR-w700.ttf"
FM = "/workspace/.fonts/NotoSansKR-w500.ttf"

img = Image.new("RGB", (W, H), "#04241d")

# 대각선 그라데이션 배경
top = (4, 40, 34)
bottom = (6, 62, 52)
for y in range(H):
    t = y / (H - 1)
    # 대각선 느낌: 좌상단 어둡게
    for_x = Image.new("RGB", (1, 1))
    r = int(top[0] + (bottom[0] - top[0]) * t)
    g = int(top[1] + (bottom[1] - top[1]) * t)
    b = int(top[2] + (bottom[2] - top[2]) * t)
    ImageDraw.Draw(img).line([(0, y), (W, y)], fill=(r, g, b))

d = ImageDraw.Draw(img, "RGBA")

# 격자
for x in range(0, W, 72):
    d.line([(x, 0), (x, H)], fill=(209, 250, 229, 16), width=1)
for y in range(0, H, 72):
    d.line([(0, y), (W, y)], fill=(209, 250, 229, 16), width=1)

# 우상단 글로우
glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
gd = ImageDraw.Draw(glow)
gd.ellipse([W - 560, -320, W + 240, 220], fill=(16, 185, 129, 60))
glow = glow.filter(__import__("PIL.ImageFilter", fromlist=["ImageFilter"]).GaussianBlur(90))
img = Image.alpha_composite(img.convert("RGBA"), glow).convert("RGB")
d = ImageDraw.Draw(img, "RGBA")

f_title = ImageFont.truetype(F, 66)
f_sub = ImageFont.truetype(FM, 30)
f_badge = ImageFont.truetype(FB, 24)
f_chip = ImageFont.truetype(FB, 27)
f_domain = ImageFont.truetype(FB, 27)

# 로고 + 워드마크
d.rounded_rectangle([80, 74, 136, 130], radius=16, fill=(13, 148, 136))
# 핀
d.polygon([(108, 119), (98, 102), (118, 102)], fill=(209, 250, 229))
d.ellipse([96, 84, 120, 108], outline=(209, 250, 229), width=5)
d.ellipse([104, 92, 112, 100], fill=(13, 148, 136))
f_word = ImageFont.truetype(F, 36)
d.text((152, 84), "공공맵", font=f_word, fill=(255, 255, 255))

# 배지
badge = "공공데이터 기반 생활 정보 허브"
bw = d.textlength(badge, font=f_badge)
d.rounded_rectangle([80, 176, 80 + bw + 44, 176 + 52], radius=26, fill=(255, 255, 255, 28))
d.text((102, 189), badge, font=f_badge, fill=(167, 243, 208))

# 제목
d.text((80, 254), "공공데이터로 한눈에 찾는", font=f_title, fill=(255, 255, 255))
d.text((80, 336), "생활 지도, 공공맵", font=f_title, fill=(167, 243, 208))

# 부제
d.text((82, 432), "달빛어린이병원 175곳 · 무료 공영주차장 12,402곳", font=f_sub, fill=(226, 240, 236, 230))

# 칩
chips = [("달빛찾기 · 야간 소아 진료", False), ("무료주차찾기", False), ("3호 지도 준비 중", True)]
x = 82
cy = 500
for label, ghost in chips:
    tw = d.textlength(label, font=f_chip)
    cw = tw + 52
    if ghost:
        d.rounded_rectangle([x, cy, x + cw, cy + 62], radius=31, outline=(167, 243, 208, 110), width=2, fill=(255, 255, 255, 10))
        d.text((x + 26, cy + 14), label, font=f_chip, fill=(209, 250, 229, 220))
    else:
        d.rounded_rectangle([x, cy, x + cw, cy + 62], radius=31, fill=(255, 255, 255, 26))
        d.text((x + 26, cy + 14), label, font=f_chip, fill=(255, 255, 255))
    x += cw + 14

# 도메인 (우상단)
dw = d.textlength("gonggongmap.com", font=f_domain)
d.text((W - 80 - dw, 88), "gonggongmap.com", font=f_domain, fill=(167, 243, 208))

img.save("/workspace/gonggongmap-hub/public/og.png", "PNG", optimize=True)
print("saved", img.size)
