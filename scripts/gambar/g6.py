# -*- coding: utf-8 -*-
"""Gambar soal course 11h, 11i, 12a, 12b, 13a, 13b, 14a."""
import sys
sys.path.insert(0, r"C:/Users/user/Documents/myOSN/scripts")
from gaya_gambar import *  # noqa
import numpy as np
from matplotlib.patches import FancyBboxPatch, FancyArrowPatch, Ellipse, Rectangle, Polygon


def kotak(ax, x, y, teks, w=1.6, h=0.55, fc=LATAR, ec=NAVY, fs=11, bold=False):
    ax.add_patch(FancyBboxPatch((x - w / 2, y - h / 2), w, h, boxstyle="round,pad=0.02,rounding_size=0.08",
                                fc=fc, ec=ec, lw=1.2))
    ax.text(x, y, teks, ha="center", va="center", fontsize=fs, color=NAVY, fontweight="bold" if bold else "normal")


def panah(ax, a, b, warna=ABU, teks=None, off=(0, 0), lw=1.3, ms=12):
    ax.add_patch(FancyArrowPatch(a, b, arrowstyle="-|>", mutation_scale=ms, color=warna, lw=lw,
                                 shrinkA=2, shrinkB=2))
    if teks:
        ax.text((a[0] + b[0]) / 2 + off[0], (a[1] + b[1]) / 2 + off[1], teks, ha="center", va="center",
                fontsize=10.5, color=ABU, bbox=dict(fc="white", ec="none", pad=0.6))


# ---------- 11h-07 tabel ciri hewan ----------
def g_11h_07():
    kol = ["Hewan", "Simetri", "Lapisan\nembrio", "Rongga\ntubuh", "Segmen\ntubuh", "Ciri lain"]
    baris = [
        ["K", "radial", "2", "tidak ada", "tidak", "sel penyengat"],
        ["L", "bilateral", "3", "tidak ada", "tidak", "tubuh pipih, saluran\npencernaan satu lubang"],
        ["M", "bilateral", "3", "rongga semu", "tidak", "tubuh gilig, berkutikula,\npencernaan lengkap"],
        ["N", "bilateral", "3", "selom", "ya", "klitelum dan seta"],
    ]
    fig, ax = plt.subplots(figsize=(6.4, 2.6))
    ax.axis("off")
    t = ax.table(cellText=baris, colLabels=kol, loc="center", cellLoc="center",
                 colWidths=[0.11, 0.13, 0.11, 0.17, 0.11, 0.35])
    t.auto_set_font_size(False)
    t.set_fontsize(10.5)
    t.scale(1, 2.1)
    for (r, c), cel in t.get_celld().items():
        cel.set_edgecolor(GARIS)
        if r == 0:
            cel.set_facecolor(NAVY)
            cel.get_text().set_color("white")
            cel.get_text().set_fontweight("bold")
            cel.set_height(cel.get_height() * 1.15)
        elif c == 0:
            cel.set_facecolor(LATAR)
            cel.get_text().set_fontweight("bold")
    simpan(fig, "11h-07")


# ---------- 11h-13 kunci rencana tubuh ----------
def g_11h_13():
    fig, ax = plt.subplots(figsize=(6.0, 4.6))
    ax.set_xlim(0, 10); ax.set_ylim(0, 8.4); ax.axis("off")
    kotak(ax, 3.0, 7.7, "Memiliki jaringan sejati?", w=3.6)
    kotak(ax, 0.9, 6.3, "I", w=0.8, fc=KUNING, bold=True)
    kotak(ax, 4.6, 6.3, "Simetri tubuh?", w=2.6)
    kotak(ax, 2.6, 4.9, "II", w=0.8, fc=KUNING, bold=True)
    kotak(ax, 6.4, 4.9, "Rongga tubuh?", w=2.6)
    kotak(ax, 3.9, 3.3, "III", w=0.8, fc=KUNING, bold=True)
    kotak(ax, 5.6, 3.3, "IV", w=0.8, fc=KUNING, bold=True)
    kotak(ax, 7.9, 3.3, "Blastopor menjadi?", w=3.0)
    kotak(ax, 6.6, 1.5, "V", w=0.8, fc=KUNING, bold=True)
    kotak(ax, 9.1, 1.5, "VI", w=0.8, fc=KUNING, bold=True)
    panah(ax, (2.2, 7.42), (1.0, 6.6), teks="tidak", off=(-0.35, 0.1))
    panah(ax, (3.8, 7.42), (4.5, 6.6), teks="ya", off=(0.3, 0.1))
    panah(ax, (4.0, 6.02), (2.7, 5.2), teks="radial", off=(-0.45, 0.1))
    panah(ax, (5.2, 6.02), (6.3, 5.2), teks="bilateral", off=(0.6, 0.1))
    panah(ax, (5.6, 4.62), (4.0, 3.6), teks="tidak ada", off=(-0.7, 0.05))
    panah(ax, (6.1, 4.62), (5.6, 3.6), teks="semu", off=(0.05, 0.15))
    panah(ax, (7.0, 4.62), (7.8, 3.6), teks="selom", off=(0.55, 0.1))
    panah(ax, (7.4, 3.02), (6.7, 1.8), teks="mulut", off=(-0.5, 0.05))
    panah(ax, (8.4, 3.02), (9.0, 1.8), teks="anus", off=(0.45, 0.05))
    simpan(fig, "11h-13")


# ---------- 11i-08 Biston betularia ----------
def g_11i_08():
    th = [1850, 1860, 1870, 1880, 1890, 1900, 1920, 1940, 1955, 1965, 1975, 1985, 1995, 2005]
    p = [2, 10, 35, 65, 88, 95, 97, 96, 95, 92, 85, 65, 35, 10]
    fig, ax = plt.subplots(figsize=(5.6, 3.4))
    ax.plot(th, p, color=NAVY, lw=2.2, marker="o", ms=4.5)
    ax.axvline(1956, color=MERAH, ls="--", lw=1.4)
    ax.text(1958, 20, "Undang-Undang\nUdara Bersih\n(1956)", color=MERAH, fontsize=10.5, va="center")
    ax.set_xlabel("Tahun")
    ax.set_ylabel("Ngengat bentuk gelap (%)")
    ax.set_ylim(0, 105); ax.set_xlim(1845, 2010)
    ax.grid(True, axis="y")
    ax.set_title("Ngengat Biston betularia di sekitar kota industri\n(data disederhanakan)", fontsize=12)
    simpan(fig, "11i-08")


# ---------- 11i-14 peluruhan C-14 ----------
def g_11i_14():
    t = np.linspace(0, 30000, 400)
    sisa = 100 * 0.5 ** (t / 5730)
    fig, ax = plt.subplots(figsize=(5.6, 3.6))
    ax.plot(t, sisa, color=BIRU, lw=2.4)
    ax.set_xlim(0, 30000); ax.set_ylim(0, 105)
    ax.set_xticks(range(0, 30001, 5000))
    ax.set_xticklabels([f"{x:,}".replace(",", ".") for x in range(0, 30001, 5000)])
    ax.set_xticks(range(0, 30001, 1000), minor=True)
    ax.set_yticks(range(0, 101, 10))
    ax.grid(True, which="major", color=GARIS, lw=0.9)
    ax.grid(True, which="minor", color=GARIS, lw=0.4, alpha=0.7)
    ax.set_xlabel("Waktu sejak organisme mati (tahun)")
    ax.set_ylabel("C-14 yang tersisa (%)")
    simpan(fig, "11i-14")


# ---------- 12a-07 osmosis kentang ----------
def g_12a_07():
    c = [0.0, 0.2, 0.4, 0.6, 0.8, 1.0]
    m = [16, 4, -6, -13, -17, -19]
    fig, ax = plt.subplots(figsize=(5.4, 3.5))
    ax.axhline(0, color=ABU, lw=1)
    ax.plot(c, m, color=TOSCA, lw=2.2, marker="o", ms=6)
    for x, y in zip(c, m):
        ax.annotate(f"{y:+d}".replace("-", "\u2212"), (x, y), textcoords="offset points",
                    xytext=(8, 6 if y >= 0 else -14), fontsize=10.5, color=NAVY)
    ax.set_xlabel("Konsentrasi larutan sukrosa (M)")
    ax.set_ylabel("Perubahan massa (%)")
    ax.set_xticks(c); ax.set_xticklabels([f"{x:.1f}".replace(".", ",") for x in c])
    ax.set_ylim(-24, 22); ax.set_xlim(-0.05, 1.12)
    ax.grid(True, axis="y")
    simpan(fig, "12a-07")


# ---------- 12a-14 kinetika transpor ----------
def g_12a_14():
    c = np.linspace(0, 10, 200)
    x = 8 * c / (1.5 + c)
    y = 0.65 * c
    fig, ax = plt.subplots(figsize=(5.2, 3.5))
    ax.plot(c, x, color=MERAH, lw=2.4)
    ax.plot(c, y, color=BIRU, lw=2.4)
    ax.text(9.6, 7.3, "Zat X", color=MERAH, fontsize=12, ha="right", fontweight="bold")
    ax.text(9.0, 5.0, "Zat Y", color=BIRU, fontsize=12, ha="right", fontweight="bold")
    ax.set_xlabel("Konsentrasi zat di luar sel (satuan relatif)")
    ax.set_ylabel("Laju masuk ke sel\n(satuan relatif)")
    ax.set_xlim(0, 10); ax.set_ylim(0, 8.5)
    ax.set_xticks([]); ax.set_yticks([])
    simpan(fig, "12a-14")


# ---------- 12b-08 sarkomer ----------
def g_12b_08():
    fig, ax = plt.subplots(figsize=(6.0, 3.0))
    ax.set_xlim(-0.35, 2.75); ax.set_ylim(-1.05, 1.42); ax.axis("off")
    for xz in (0, 2.4):
        ax.plot([xz, xz], [-0.55, 0.55], color=NAVY, lw=3)
    for yy in (-0.36, -0.12, 0.12, 0.36):
        ax.plot([0, 1.0], [yy, yy], color=TOSCA, lw=2)
        ax.plot([1.4, 2.4], [yy, yy], color=TOSCA, lw=2)
    for yy in (-0.24, 0.0, 0.24):
        ax.plot([0.4, 2.0], [yy, yy], color=MERAH, lw=5, solid_capstyle="butt")
    def ukur(x1, x2, y, teks):
        ax.annotate("", (x1, y), (x2, y), arrowprops=dict(arrowstyle="<|-|>", color=ABU, lw=1.1, mutation_scale=10))
        ax.text((x1 + x2) / 2, y + 0.09, teks, ha="center", va="bottom", fontsize=10.5, color=NAVY,
                bbox=dict(fc="white", ec="none", pad=0.4))
    ukur(0, 2.4, 0.78, "panjang sarkomer 2,4 µm")
    ukur(0.4, 2.0, -0.78, "filamen miosin 1,6 µm")
    ukur(0, 1.0, -0.98 + 0.02, "")
    ax.text(0.5, -1.03, "filamen aktin 1,0 µm", ha="center", va="top", fontsize=10.5, color=NAVY)
    ax.text(0, -0.66, "garis Z", ha="center", fontsize=10, color=ABU, va="top")
    ax.text(2.4, -0.66, "garis Z", ha="center", fontsize=10, color=ABU, va="top")
    ax.plot([], [], color=TOSCA, lw=2, label="aktin (tipis)")
    ax.plot([], [], color=MERAH, lw=5, label="miosin (tebal)")
    ax.legend(loc="upper center", bbox_to_anchor=(0.5, 1.02), fontsize=10.5, frameon=False, ncol=2)
    simpan(fig, "12b-08")


# ---------- 12b-12 tiga jenis otot ----------
def g_12b_12():
    fig, axs = plt.subplots(1, 3, figsize=(6.4, 2.6))
    for a, h in zip(axs, "PQR"):
        a.set_xlim(0, 4); a.set_ylim(0, 3); a.set_aspect("equal"); a.axis("off")
        a.text(2, 2.95, h, ha="center", va="top", fontsize=13, fontweight="bold", color=NAVY)
    sel = "#f6c9c0"; tepi = "#b5523b"; inti = "#4b3b8f"
    # P: otot rangka - silinder panjang, banyak inti di tepi, lurik
    a = axs[0]
    for y0 in (0.55, 1.45):
        a.add_patch(Rectangle((0.1, y0), 3.8, 0.75, fc=sel, ec=tepi, lw=1.2))
        for x in np.arange(0.2, 3.9, 0.13):
            a.plot([x, x], [y0 + 0.03, y0 + 0.72], color=tepi, lw=0.6, alpha=0.7)
        for x in (0.6, 1.5, 2.4, 3.3):
            a.add_patch(Ellipse((x, y0 + 0.66), 0.38, 0.1, fc=inti, ec="none"))
        for x in (1.05, 1.95, 2.85):
            a.add_patch(Ellipse((x, y0 + 0.09), 0.38, 0.1, fc=inti, ec="none"))
    # Q: otot jantung - bercabang, lurik, inti tengah, diskus interkalaris
    a = axs[1]
    pts = [[(0.1, 0.5), (1.9, 0.5), (1.9, 1.05), (0.1, 1.05)],
           [(2.1, 0.5), (3.9, 0.5), (3.9, 1.05), (2.1, 1.05)],
           [(0.1, 1.5), (1.9, 1.5), (1.9, 2.05), (0.1, 2.05)],
           [(2.1, 1.5), (3.9, 1.5), (3.9, 2.05), (2.1, 2.05)]]
    for p in pts:
        a.add_patch(Polygon(p, fc=sel, ec=tepi, lw=1.2))
        x0, x1 = p[0][0], p[1][0]; y0, y1 = p[0][1], p[2][1]
        for x in np.arange(x0 + 0.1, x1, 0.13):
            a.plot([x, x], [y0 + 0.03, y1 - 0.03], color=tepi, lw=0.6, alpha=0.7)
        a.add_patch(Ellipse(((x0 + x1) / 2, (y0 + y1) / 2), 0.36, 0.2, fc=inti, ec="none"))
    a.add_patch(Polygon([(1.3, 1.05), (1.7, 1.05), (2.5, 1.5), (2.1, 1.5)], fc=sel, ec=tepi, lw=1.2))
    for x in (2.0, 2.0):
        pass
    a.plot([2.0, 2.0], [0.5, 1.05], color=NAVY, lw=3)
    a.plot([2.0, 2.0], [1.5, 2.05], color=NAVY, lw=3)
    # R: otot polos - gelendong, satu inti di tengah, tanpa lurik
    a = axs[2]
    for (cx, cy) in [(1.05, 0.7), (2.95, 0.7), (2.0, 1.4), (1.05, 2.1), (2.95, 2.1)]:
        xs = np.linspace(-0.85, 0.85, 60)
        hw = 0.24 * (1 - (xs / 0.85) ** 2)
        poly = np.r_[np.c_[cx + xs, cy + hw], np.c_[cx + xs[::-1], cy - hw[::-1]]]
        a.add_patch(Polygon(poly, fc=sel, ec=tepi, lw=1.0, closed=True))
        a.add_patch(Ellipse((cx, cy), 0.42, 0.13, fc=inti, ec="none"))
    simpan(fig, "12b-12")


# ---------- 13a-07 jaring makanan ----------
def g_13a_07():
    fig, ax = plt.subplots(figsize=(5.8, 4.4))
    ax.set_xlim(0, 10); ax.set_ylim(0, 8); ax.axis("off")
    pos = {"Padi": (5, 0.7), "Tikus": (1.6, 2.9), "Belalang": (5, 2.9), "Burung pipit": (8.4, 2.9),
           "Katak": (5, 4.9), "Ular": (2.6, 5.6), "Elang": (6.4, 7.3)}
    makan = [("Padi", "Tikus"), ("Padi", "Belalang"), ("Padi", "Burung pipit"), ("Belalang", "Burung pipit"),
             ("Belalang", "Katak"), ("Katak", "Ular"), ("Tikus", "Ular"), ("Tikus", "Elang"),
             ("Ular", "Elang"), ("Burung pipit", "Elang")]
    w = {k: (2.0 if k == "Burung pipit" else 1.45) for k in pos}
    def tepi(c, d, ww, hh):
        dx, dy = d[0] - c[0], d[1] - c[1]
        t = min((ww / 2 + 0.08) / abs(dx) if dx else 9e9, (hh / 2 + 0.08) / abs(dy) if dy else 9e9)
        return (c[0] + dx * t, c[1] + dy * t)
    for a, b in makan:
        pa, pb = pos[a], pos[b]
        ax.add_patch(FancyArrowPatch(tepi(pa, pb, w[a], 0.6), tepi(pb, pa, w[b], 0.6), arrowstyle="-|>",
                                     mutation_scale=14, color=ABU, lw=1.4, shrinkA=0, shrinkB=0))
    warna = {"Padi": "#dcefd0"}
    for k, (x, y) in pos.items():
        kotak(ax, x, y, k, w=w[k], h=0.6, fc=warna.get(k, LATAR))
    ax.text(9.9, 0.15, "Arah panah: dimakan oleh", ha="right", fontsize=10, color=ABU)
    simpan(fig, "13a-07")


# ---------- 13a-09 mangsa pemangsa ----------
def g_13a_09():
    t = np.linspace(0, 40, 400)
    P = 60 + 35 * np.sin(2 * np.pi * t / 16)
    Q = 22 + 10 * np.sin(2 * np.pi * (t - 4) / 16)
    fig, ax = plt.subplots(figsize=(5.6, 3.3))
    ax.plot(t, P, color=TOSCA, lw=2.3)
    ax.plot(t, Q, color=MERAH, lw=2.3)
    ax.plot([], [], color=TOSCA, lw=2.3, label="Populasi P")
    ax.plot([], [], color=MERAH, lw=2.3, label="Populasi Q")
    ax.legend(frameon=False, ncol=2, loc="upper center", bbox_to_anchor=(0.5, 1.15))
    ax.set_xlabel("Waktu (tahun)")
    ax.set_ylabel("Jumlah individu (ribu)")
    ax.set_ylim(0, 108); ax.set_xlim(0, 40)
    ax.grid(True, axis="y")
    simpan(fig, "13a-09")


# ---------- 13a-15 nitrogen tiga tabung ----------
def g_13a_15():
    data = {"Tabung 1": [40, 1, 1], "Tabung 2": [5, 33, 2], "Tabung 3": [4, 2, 34]}
    ion = ["NH\u2084\u207a", "NO\u2082\u207b", "NO\u2083\u207b"]
    wr = [OREN, UNGU, BIRU]
    fig, ax = plt.subplots(figsize=(5.6, 3.4))
    x = np.arange(3); lb = 0.26
    for i in range(3):
        v = [data[k][i] for k in data]
        b = ax.bar(x + (i - 1) * lb, v, lb, color=wr[i], label=ion[i])
        for xi, vi in zip(x + (i - 1) * lb, v):
            ax.text(xi, vi + 0.8, str(vi), ha="center", fontsize=10, color=NAVY)
    ax.set_xticks(x); ax.set_xticklabels(list(data))
    ax.set_ylabel("Kadar setelah 2 minggu (mg/L)")
    ax.set_ylim(0, 46)
    ax.legend(frameon=False, ncol=3, loc="upper center", bbox_to_anchor=(0.5, 1.13))
    simpan(fig, "13a-15")


# ---------- 13b-07 biomagnifikasi DDT ----------
def g_13b_07():
    nama = ["Air", "Zooplankton", "Ikan kecil", "Ikan besar", "Burung\npemakan ikan"]
    v = [0.00005, 0.04, 0.5, 2, 25]
    lab = ["0,00005", "0,04", "0,5", "2", "25"]
    fig, ax = plt.subplots(figsize=(5.6, 3.5))
    b = ax.bar(nama, v, color=[AIR, TOSCA, BIRU, UNGU, MERAH], width=0.6, ec=NAVY, lw=0.6)
    ax.set_yscale("log"); ax.set_ylim(1e-5, 200)
    for i, (vi, l) in enumerate(zip(v, lab)):
        ax.text(i, vi * 1.5, l, ha="center", fontsize=10.5, color=NAVY)
    ax.set_ylabel("Kadar DDT (ppm, skala log)")
    ax.set_yticks([1e-4, 1e-2, 1, 100])
    ax.set_yticklabels(["0,0001", "0,01", "1", "100"])
    ax.tick_params(axis="x", labelsize=10.5)
    simpan(fig, "13b-07")


# ---------- 13b-09 kurva oksigen sungai ----------
def g_13b_09():
    km = np.linspace(-3, 20, 300)
    do = np.where(km < 0, 8.0, 8.0 - 6.0 * (km / 4.0) * np.exp(1 - km / 4.0))
    fig, ax = plt.subplots(figsize=(5.8, 3.4))
    ax.plot(km, do, color=BIRU, lw=2.4)
    ax.axvline(0, color=ABU, ls="--", lw=1.2)
    ax.text(0.3, 9.2, "pipa limbah organik", fontsize=10.5, color=ABU)
    titik = {"P": 0.5, "Q": 4.0, "R": 10.0, "S": 18.0}
    for k, x in titik.items():
        y = 8.0 - 6.0 * (x / 4.0) * np.exp(1 - x / 4.0)
        ax.plot(x, y, "o", color=NAVY, ms=6)
        ax.text(x, y + 0.45, k, ha="center", fontsize=12, fontweight="bold", color=NAVY)
    ax.set_xlabel("Jarak dari pipa limbah ke arah hilir (km)")
    ax.set_ylabel("Oksigen terlarut (mg/L)")
    ax.set_ylim(0, 9.8); ax.set_xlim(-3, 20)
    ax.grid(True, axis="y")
    simpan(fig, "13b-09")


# ---------- 14a-11 lebar lingkaran tahun ----------
def g_14a_11():
    th = list(range(2010, 2022))
    w = [4.2, 4.0, 4.4, 3.9, 4.1, 1.6, 3.8, 4.3, 4.0, 1.9, 3.7, 4.2]
    fig, ax = plt.subplots(figsize=(5.8, 3.2))
    ax.bar(th, w, color=HIJAU, width=0.65)
    ax.set_xticks(th); ax.set_xticklabels([str(t) for t in th], rotation=45)
    ax.set_ylabel("Lebar lingkaran tahun (mm)")
    ax.set_xlabel("Tahun terbentuk")
    ax.set_ylim(0, 5); ax.grid(True, axis="y")
    simpan(fig, "14a-11")


# ---------- 14a-14 potometer ----------
def g_14a_14():
    t = np.arange(0, 11, 1)
    fig, ax = plt.subplots(figsize=(5.4, 3.4))
    ax.plot(t, 2.0 * t, color=TOSCA, lw=2.2, marker="o", ms=4.5)
    ax.plot(t, 4.5 * t, color=MERAH, lw=2.2, marker="s", ms=4.5)
    ax.text(10.2, 20, "I", color=TOSCA, fontsize=13, fontweight="bold", va="center")
    ax.text(10.2, 45, "II", color=MERAH, fontsize=13, fontweight="bold", va="center")
    ax.set_xlabel("Waktu (menit)")
    ax.set_ylabel("Jarak gelembung bergeser (mm)")
    ax.set_xlim(0, 11); ax.set_ylim(0, 50)
    ax.set_xticks(range(0, 11, 2)); ax.set_yticks(range(0, 51, 5))
    ax.grid(True)
    simpan(fig, "14a-14")


if __name__ == "__main__":
    for f in [g_11h_07, g_11h_13, g_11i_08, g_11i_14, g_12a_07, g_12a_14, g_12b_08, g_12b_12,
              g_13a_07, g_13a_09, g_13a_15, g_13b_07, g_13b_09, g_14a_11, g_14a_14]:
        f()
        print("ok", f.__name__)
