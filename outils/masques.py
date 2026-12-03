"""Masques des effets sur photo (v2) : murs et volets de la façade (nuancier), toit de l'ouverture (reflet).
Calculés sur les images produites (assets/images/grok/*), écrits en PNG blanc à alpha dans assets/images/masques/.
Relancer après un nouveau produire.mjs : python3 outils/masques.py"""
import numpy as np
from PIL import Image, ImageFilter
from pathlib import Path

R = Path(__file__).resolve().parent.parent
G = R / 'assets/images/grok'
S = R / 'assets/images/masques'
S.mkdir(parents=True, exist_ok=True)


def hsv(a):
    a = a.astype(np.float32) / 255
    mx, mn = a.max(2), a.min(2)
    sat = np.where(mx > 0, (mx - mn) / np.maximum(mx, 1e-6), 0)
    return mx, sat, a


def ecrire(masque, nom, largeur, flou=1.2):
    m = Image.fromarray((np.clip(masque, 0, 1) * 255).astype(np.uint8), 'L')
    m = m.filter(ImageFilter.GaussianBlur(flou))
    h = round(m.height * largeur / m.width)
    m = m.resize((largeur, h), Image.LANCZOS)
    rgba = Image.new('RGBA', m.size, (255, 255, 255, 0))
    rgba.putalpha(m)
    rgba.save(S / nom, optimize=True)
    print(nom, rgba.size, (S / nom).stat().st_size // 1024, 'Ko')


# ---- Façade (nuancier) : source 1728 × 1152, image produite 1920 × 1280 ----
im = Image.open(G / 'accueil-facade-1920.webp').convert('RGB')
W, H = im.size
k = W / 1728
v, s, a = hsv(np.asarray(im))
yy, xx = np.mgrid[0:H, 0:W]
# fenêtres (cadres, vitrages et appuis) et descente d'eau, en coordonnées de la source
fenetres = [(222, 532, 405, 872), (205, 870, 422, 897), (765, 548, 950, 902), (757, 875, 950, 902), (1268, 560, 1428, 884), (1550, 485, 1580, 1030)]
hors = np.zeros((H, W), bool)
for x0, y0, x1, y1 in fenetres:
    hors |= (xx >= x0 * k) & (xx <= x1 * k) & (yy >= y0 * k) & (yy <= y1 * k)
volets = [(112, 532, 208, 876), (404, 540, 498, 876), (672, 546, 761, 880), (944, 553, 1031, 882), (1186, 560, 1271, 882), (1434, 568, 1516, 882)]
dans_volet = np.zeros((H, W), bool)
for x0, y0, x1, y1 in volets:
    dans_volet |= (xx >= x0 * k) & (xx <= x1 * k) & (yy >= y0 * k) & (yy <= y1 * k)
toit = yy < (470 + 0.02 * xx / k) * k          # au-dessus de la gouttière
socle = yy > 1022 * k
mur = (v > 0.66) & (s < 0.11) & ~toit & ~socle & ~hors & ~dans_volet & (xx < 1682 * k)
volet = dans_volet & (v > 0.38) & (v < 0.86) & (s < 0.16)
ecrire(mur, 'facade-murs.png', 1200)
ecrire(volet, 'facade-volets.png', 1200, flou=0.8)

# ---- Toit de l'ouverture (reflet) : ordinateur 16:9 et téléphone 9:16 ----
for src, nom, haut, cadre in (('accueil-ouverture-1920.webp', 'ouverture-toit.png', 0.62, (0.40, 0.92, 0.10)), ('accueil-ouverture-mobile-1080.webp', 'ouverture-toit-mobile.png', 0.62, (0.2, 1.0, 0.36))):
    im = Image.open(G / src).convert('RGB')
    W, H = im.size
    v, s, a = hsv(np.asarray(im))
    yy, xx = np.mgrid[0:H, 0:W]
    bleu = a[..., 2] - a[..., 0]
    ardoise = (v > 0.12) & (v < 0.74) & (s < 0.22) & (bleu > -0.02) & (yy < H * haut) & (xx > W * cadre[0]) & (xx < W * cadre[1]) & (yy > H * cadre[2])
    # garder les grandes zones : ouverture morphologique simple par flou + seuil
    m = Image.fromarray((ardoise * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(6))
    m = (np.asarray(m) > 120).astype(np.float32)
    ecrire(m, nom, 1000 if W > H else 600, flou=3)
