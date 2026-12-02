# -*- coding: utf-8 -*-
"""아이콘·스플래시 원본 만들기 — 루트의 icon-512.png 하나에서 앱용 자산을 뽑는다.

    python3 app/scripts/make-assets.py

결과 (app/assets/):
    icon-only.png       1024  그대로 (레거시 아이콘·스토어용)
    icon-foreground.png 1024  배경을 투명하게 뺀 민트 점 + SYNC (안드로이드 적응형 아이콘 앞면)
    icon-background.png 1024  원본과 같은 위→아래 그라데이션 (적응형 아이콘 뒷면)
    splash.png / splash-dark.png  2732 검은 배경 가운데 로고
"""
import pathlib

import numpy as np
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parents[2]   # 저장소 루트
OUT = ROOT / 'app' / 'assets'
OUT.mkdir(parents=True, exist_ok=True)

src = Image.open(ROOT / 'icon-512.png').convert('RGB')
a = np.array(src).astype(np.float32)
lum = a.max(axis=2)

# 배경(어두운 초록·검정)은 최대 70 근처, 점·글자는 200 이상 → 그 사이를 부드럽게 알파로
alpha = np.clip((lum - 72.0) / 60.0, 0.0, 1.0)
fg = np.dstack([a, alpha * 255.0]).astype(np.uint8)
fg_im = Image.fromarray(fg, 'RGBA')

# 앞면: @capacitor/assets 가 16.7% 씩 안쪽으로 넣으므로(안전 영역 66%) 내용을 캔버스 폭에 꽉 채운다.
bbox = fg_im.getbbox()
logo = fg_im.crop(bbox)
logo = logo.resize((1024, int(logo.height * 1024 / logo.width)), Image.LANCZOS)
fore = Image.new('RGBA', (1024, 1024), (0, 0, 0, 0))
fore.paste(logo, (0, (1024 - logo.height) // 2), logo)
fore.save(OUT / 'icon-foreground.png')

# 뒷면: 원본과 같은 세로 그라데이션
top = np.array(src)[0, :, :].mean(axis=0)
bot = np.array(src)[-1, :, :].mean(axis=0)
rows = np.linspace(0.0, 1.0, 1024)[:, None]
grad = (top[None, None, :] * (1 - rows[:, :, None]) + bot[None, None, :] * rows[:, :, None])
bg = np.repeat(grad, 1024, axis=1).astype(np.uint8)
Image.fromarray(bg, 'RGB').save(OUT / 'icon-background.png')

# 전체 아이콘(그대로 키운 것)
src.resize((1024, 1024), Image.LANCZOS).save(OUT / 'icon-only.png')

# 스플래시: 검은 바탕 가운데에 로고만 (점 + SYNC)
side = 2732
target_w = 640
logo = logo.resize((target_w, int(logo.height * target_w / logo.width)), Image.LANCZOS)
splash = Image.new('RGB', (side, side), (5, 5, 6))
splash.paste(logo, ((side - logo.width) // 2, (side - logo.height) // 2), logo)
splash.save(OUT / 'splash.png')
splash.save(OUT / 'splash-dark.png')

for p in sorted(OUT.iterdir()):
    print('  ' + p.name.ljust(22), p.stat().st_size)
