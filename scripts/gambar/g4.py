# -*- coding: utf-8 -*-
"""Gambar soal course 08b, 08c, 08d, 09a, 09b, 10a. Jalankan: python scripts/gambar/g4.py"""
import sys
sys.path.insert(0, r"C:/Users/user/Documents/myOSN/scripts")
from gaya_gambar import *  # noqa
import numpy as np
from matplotlib.patches import Circle, Ellipse, FancyArrowPatch, Rectangle


# ---------- helper rangkaian ----------
def resistor(ax, x0, y0, x1, y1, label=None, off=(0, 0.22), n=6, amp=0.12, lw=2):
    """Resistor zigzag dari (x0,y0) ke (x1,y1); bagian zigzag di tengah 50%."""
    p0 = np.array([x0, y0], float); p1 = np.array([x1, y1], float)
    d = p1 - p0; L = np.linalg.norm(d); u = d / L; nrm = np.array([-u[1], u[0]])
    a = p0 + u * L * 0.25; b = p0 + u * L * 0.75
    pts = [p0, a]
    for i in range(1, 2 * n):
        t = i / (2 * n)
        pts.append(a + (b - a) * t + nrm * amp * (1 if i % 2 else -1))
    pts += [b, p1]
    pts = np.array(pts)
    ax.plot(pts[:, 0], pts[:, 1], color=NAVY, lw=lw, solid_joinstyle="miter")
    if label:
        m = (p0 + p1) / 2
        ax.text(m[0] + off[0], m[1] + off[1], label, ha="center", va="center", fontsize=12, color=NAVY)


def baterai(ax, x, y, vertikal=True, label=None, off=(0.35, 0), plus_atas=True):
    """Simbol baterai di (x,y); garis panjang = kutub positif."""
    g = 0.09
    if vertikal:
        yp = y + g if plus_atas else y - g
        yn = y - g if plus_atas else y + g
        ax.plot([x - 0.28, x + 0.28], [yp, yp], color=NAVY, lw=2.4)
        ax.plot([x - 0.14, x + 0.14], [yn, yn], color=NAVY, lw=4)
        ax.text(x - 0.42, yp, "+", ha="center", va="center", fontsize=12, color=NAVY)
    else:
        ax.plot([x - g, x - g], [y - 0.28, y + 0.28], color=NAVY, lw=2.4)
        ax.plot([x + g, x + g], [y - 0.14, y + 0.14], color=NAVY, lw=4)
        ax.text(x - g, y + 0.42, "+", ha="center", va="center", fontsize=12, color=NAVY)
    if label:
        ax.text(x + off[0], y + off[1], label, ha="left", va="center", fontsize=12, color=NAVY)


def kawat(ax, xs, ys):
    ax.plot(xs, ys, color=NAVY, lw=2)


def bersih(ax):
    ax.set_aspect("equal"); ax.axis("off")


# ---------- 08b-07: grafik I-V dua resistor ----------
def g08b07():
    fig, ax = plt.subplots(figsize=(5, 3.6))
    V = np.linspace(0, 8, 50)
    ax.plot(V, V / 20, color=BIRU, lw=2.4)
    ax.plot(V, V / 60, color=MERAH, lw=2.4)
    ax.text(7.0, 7.0 / 20 + 0.02, "P", color=BIRU, fontsize=13, fontweight="bold", ha="right", va="bottom")
    ax.text(7.6, 7.6 / 60 + 0.02, "Q", color=MERAH, fontsize=13, fontweight="bold", ha="center", va="bottom")
    ax.set_xlim(0, 8); ax.set_ylim(0, 0.42)
    ax.set_xticks(range(0, 9, 1)); ax.set_yticks(np.arange(0, 0.41, 0.05))
    ax.set_yticklabels([f"{v:.2f}".replace(".", ",") for v in np.arange(0, 0.41, 0.05)])
    ax.grid(True)
    ax.set_xlabel("Beda potensial V (volt)"); ax.set_ylabel("Kuat arus I (ampere)")
    simpan(fig, "08b-07")


# ---------- 08b-08: rangkaian seri-paralel ----------
def g08b08():
    fig, ax = plt.subplots(figsize=(5.2, 3.2))
    # kiri baterai vertikal di x=0
    kawat(ax, [0, 0], [0, 0.9]); kawat(ax, [0, 0], [1.1, 2.4])
    baterai(ax, 0, 1.0, label="12 V", off=(0.35, 0))
    # atas: R1 dari (0,2.4) ke (2.6,2.4)
    resistor(ax, 0, 2.4, 2.6, 2.4, "R₁ = 4 Ω", off=(0, 0.3))
    kawat(ax, [2.6, 3.2], [2.4, 2.4])
    # paralel antara x=3.2 dan x=5.6, cabang atas y=2.4 dan bawah y=1.2... pakai vertikal
    kawat(ax, [3.2, 3.2], [2.4, 0]); kawat(ax, [3.2, 5.6], [2.4, 2.4]);
    resistor(ax, 3.2, 2.0, 3.2, 0.4, "6 Ω", off=(-0.5, 0))
    resistor(ax, 5.6, 2.4, 5.6, 0.0, "12 Ω", off=(0.6, 0))
    kawat(ax, [3.2, 3.2], [2.4, 2.0]); kawat(ax, [3.2, 3.2], [0.4, 0])
    kawat(ax, [0, 5.6], [0, 0])
    for x, y in [(3.2, 2.4), (3.2, 0)]:
        ax.plot(x, y, "o", color=NAVY, ms=5)
    ax.set_xlim(-0.8, 6.6); ax.set_ylim(-0.3, 2.9)
    bersih(ax)
    simpan(fig, "08b-08")


# ---------- 08b-12: rangkaian dua loop ----------
def g08b12():
    fig, ax = plt.subplots(figsize=(5.6, 3.4))
    xs = [0, 3, 6]
    kawat(ax, [0, 6], [3, 3]); kawat(ax, [0, 6], [0, 0])
    # cabang kiri: R1 atas, baterai E1 bawah
    resistor(ax, 0, 3, 0, 1.6, "R₁ = 2 Ω", off=(-1.0, 0))
    kawat(ax, [0, 0], [1.6, 1.0]); baterai(ax, 0, 0.9, label="ε₁ = 12 V", off=(-2.05, 0)); kawat(ax, [0, 0], [0.8, 0])
    # tengah: R3
    resistor(ax, 3, 3, 3, 0, "R₃ = 4 Ω", off=(1.0, 0))
    # kanan
    resistor(ax, 6, 3, 6, 1.6, "R₂ = 2 Ω", off=(1.0, 0))
    kawat(ax, [6, 6], [1.6, 1.0]); baterai(ax, 6, 0.9, label="ε₂ = 6 V", off=(0.4, 0)); kawat(ax, [6, 6], [0.8, 0])
    for x in [3]:
        ax.plot(x, 3, "o", color=NAVY, ms=5); ax.plot(x, 0, "o", color=NAVY, ms=5)
    ax.set_xlim(-2.2, 7.8); ax.set_ylim(-0.3, 3.3)
    bersih(ax)
    simpan(fig, "08b-12")


# ---------- 08c-07: dua kawat sejajar (penampang) ----------
def g08c07():
    fig, ax = plt.subplots(figsize=(5.4, 2.6))
    ax.plot([0, 12], [0, 0], color=GARIS, lw=1, ls="--")
    for x, sim, lab in [(0, "dot", "P\nI = 2 A"), (12, "x", "Q\nI = 4 A")]:
        ax.add_patch(Circle((x, 0), 0.55, fill=True, fc="white", ec=NAVY, lw=2))
        if sim == "dot":
            ax.plot(x, 0, "o", color=NAVY, ms=6)
        else:
            ax.plot([x - 0.35, x + 0.35], [-0.35, 0.35], color=NAVY, lw=2)
            ax.plot([x - 0.35, x + 0.35], [0.35, -0.35], color=NAVY, lw=2)
        ax.text(x, -1.0, lab, ha="center", va="top", fontsize=12, color=NAVY)
    ax.plot(4, 0, "o", color=MERAH, ms=7)
    ax.text(4, 0.45, "X", ha="center", va="bottom", fontsize=13, color=MERAH, fontweight="bold")
    # dimensi
    for a, b, t in [(0, 4, "4 cm"), (4, 12, "8 cm")]:
        ax.annotate("", xy=(a, 1.6), xytext=(b, 1.6), arrowprops=dict(arrowstyle="<->", color=ABU, lw=1.2))
        ax.text((a + b) / 2, 1.75, t, ha="center", va="bottom", fontsize=12, color=ABU)
    # sumbu y
    ax.annotate("", xy=(15, 1.6), xytext=(15, -0.4), arrowprops=dict(arrowstyle="->", color=NAVY, lw=1.6))
    ax.text(15.3, 1.3, "+y", fontsize=12, color=NAVY, va="center")
    ax.annotate("", xy=(17.0, -0.4), xytext=(15, -0.4), arrowprops=dict(arrowstyle="->", color=NAVY, lw=1.6))
    ax.text(17.1, -0.4, "+x", fontsize=12, color=NAVY, va="center")
    ax.set_xlim(-1.5, 18.2); ax.set_ylim(-2.4, 2.4)
    bersih(ax)
    simpan(fig, "08c-07")


# ---------- 08c-09: lintasan partikel dalam medan magnet ----------
def g08c09():
    fig, ax = plt.subplots(figsize=(5, 4.2))
    for x in np.arange(-4.5, 4.6, 1.0):
        for y in np.arange(0.5, 6.1, 1.0):
            ax.text(x, y, "×", ha="center", va="center", fontsize=11, color=ABU)
    ax.plot([-5, 5], [0, 0], color=NAVY, lw=1.5)
    R = 3.0
    # 1: belok kiri radius R dari x=-1 ; 2: kiri radius 2R dari x=1; 3: lurus x=2.5; 4: kanan radius R dari x=-3? atur supaya tidak tumpuk
    def busur(x0, r, arah, warna, lab):
        # mulai di (x0,0) bergerak ke atas; arah=-1 belok kiri, +1 kanan
        cx = x0 + arah * r
        th = np.linspace(0, np.pi * 0.42, 80)
        xs = cx - arah * r * np.cos(th); ys = r * np.sin(th)
        ax.plot(xs, ys, color=warna, lw=2.4)
        ax.text(x0, -0.45, lab, ha="center", va="top", fontsize=13, color=warna, fontweight="bold")
        ax.annotate("", xy=(xs[-1], ys[-1]), xytext=(xs[-4], ys[-4]), arrowprops=dict(arrowstyle="-|>", color=warna, lw=2))
    busur(-1.5, 3.0, -1, BIRU, "1")
    busur(0.5, 6.0, -1, MERAH, "2")
    ax.plot([2.2, 2.2], [0, 5.6], color=TOSCA, lw=2.4)
    ax.annotate("", xy=(2.2, 5.7), xytext=(2.2, 5.3), arrowprops=dict(arrowstyle="-|>", color=TOSCA, lw=2))
    ax.text(2.2, -0.45, "3", ha="center", va="top", fontsize=13, color=TOSCA, fontweight="bold")
    busur(3.0, 3.0, 1, UNGU, "4")
    ax.text(-4.9, 6.6, "B masuk bidang gambar", fontsize=12, color=NAVY, ha="left")
    ax.set_xlim(-5.2, 6.2); ax.set_ylim(-1.2, 7.0)
    bersih(ax)
    simpan(fig, "08c-09")


# ---------- 08d-07: batang di atas rel ----------
def g08d07():
    fig, ax = plt.subplots(figsize=(5.4, 3.0))
    kawat(ax, [0, 6.5], [2.4, 2.4]); kawat(ax, [0, 6.5], [0, 0])
    resistor(ax, 0, 2.4, 0, 0, "R", off=(-0.4, 0))
    ax.add_patch(Rectangle((3.85, -0.25), 0.3, 2.9, fc=OREN, ec=NAVY, lw=1.5))
    ax.annotate("", xy=(5.4, 1.2), xytext=(4.25, 1.2), arrowprops=dict(arrowstyle="-|>", color=MERAH, lw=2.2))
    ax.text(5.5, 1.2, "v", fontsize=13, color=MERAH, va="center", style="italic")
    ax.annotate("", xy=(3.4, 2.4), xytext=(3.4, 0), arrowprops=dict(arrowstyle="<->", color=ABU, lw=1.2))
    ax.text(3.25, 1.2, "L", fontsize=13, color=ABU, va="center", ha="right", style="italic")
    for x in np.arange(0.8, 6.6, 0.9):
        for y in [0.6, 1.2, 1.8]:
            if abs(x - 4.0) < 0.3 or abs(x - 3.4) < 0.25:
                continue
            ax.plot(x, y, "o", ms=3.5, color=ABU)
    ax.text(0.3, 2.75, "B keluar bidang gambar", fontsize=12, color=NAVY, ha="left")
    ax.set_xlim(-0.8, 6.8); ax.set_ylim(-0.5, 3.1)
    bersih(ax)
    simpan(fig, "08d-07")


# ---------- 08d-08: grafik fluks-waktu ----------
def g08d08():
    fig, ax = plt.subplots(figsize=(5, 3.2))
    t = [0, 2, 5, 6, 7]; f = [0, 0.4, 0.4, 0, 0]
    ax.plot(t, f, color=BIRU, lw=2.6)
    ax.set_xlim(0, 7); ax.set_ylim(0, 0.5)
    ax.set_xticks(range(0, 8)); ax.set_yticks([0, 0.1, 0.2, 0.3, 0.4])
    ax.set_yticklabels(["0", "0,1", "0,2", "0,3", "0,4"])
    ax.grid(True)
    ax.set_xlabel("Waktu t (s)"); ax.set_ylabel("Fluks Φ (Wb)")
    simpan(fig, "08d-08")


# ---------- 08d-12: empat grafik keluaran ----------
def g08d12():
    fig, axs = plt.subplots(2, 2, figsize=(5.6, 3.8), sharex=True)
    t = np.linspace(0, 2, 400)
    s = np.sin(2 * np.pi * t)
    ys = [s, np.abs(s), np.full_like(t, 0.8), np.where(s > 0, s, 0)]
    for i, (ax, y) in enumerate(zip(axs.flat, ys)):
        ax.plot(t, y, color=WARNA[i], lw=2)
        ax.axhline(0, color=ABU, lw=0.8)
        ax.set_ylim(-1.2, 1.2); ax.set_yticks([]); ax.set_xticks([])
        ax.set_title(f"Grafik {i + 1}", fontsize=12)
        ax.set_ylabel("ε", fontsize=12, rotation=0, labelpad=8)
    for ax in axs[1]:
        ax.set_xlabel("t", fontsize=12)
    fig.tight_layout()
    simpan(fig, "08d-12")


# ---------- 09a-08: posisi Bulan ----------
def g09a08():
    fig, ax = plt.subplots(figsize=(5.4, 4.2))
    ax.add_patch(Circle((0, 0), 0.55, fc=BIRU, ec=NAVY, lw=1.5))
    ax.text(0, 0, "Bumi", ha="center", va="center", fontsize=11, color="white", fontweight="bold")
    r = 2.0
    ax.add_patch(Circle((0, 0), r, fill=False, ec=GARIS, lw=1.2, ls="--"))
    for k in range(8):
        a = np.deg2rad(45 * k)
        x, y = r * np.cos(a), r * np.sin(a)
        ax.add_patch(Circle((x, y), 0.22, fc="#cfd3da", ec=NAVY, lw=1.2))
        ax.text(1.27 * x, 1.27 * y, str(k + 1), ha="center", va="center", fontsize=13, color=NAVY, fontweight="bold")
    # arah orbit
    th = np.deg2rad(np.linspace(100, 140, 20))
    ax.annotate("", xy=(2.35 * np.cos(th[-1]), 2.35 * np.sin(th[-1])), xytext=(2.35 * np.cos(th[0]), 2.35 * np.sin(th[0])),
                arrowprops=dict(arrowstyle="-|>", color=MERAH, lw=1.8, connectionstyle="arc3,rad=0.15"))
    # cahaya Matahari dari kanan
    for y in [-1.5, -0.5, 0.5, 1.5]:
        ax.annotate("", xy=(3.2, y), xytext=(4.4, y), arrowprops=dict(arrowstyle="-|>", color=OREN, lw=1.8))
    ax.text(3.8, 2.1, "Cahaya\nMatahari", ha="center", va="bottom", fontsize=12, color=OREN)
    ax.text(0.5, -3.1, "Dilihat dari atas kutub utara Bumi", fontsize=11, color=ABU, ha="center")
    ax.set_xlim(-3.5, 4.6); ax.set_ylim(-3.4, 3.0)
    bersih(ax)
    simpan(fig, "09a-08")


# ---------- 09a-11: profil suhu atmosfer ----------
def g09a11():
    fig, ax = plt.subplots(figsize=(4.8, 4.4))
    h = [0, 12, 20, 50, 85, 110]; T = [15, -56, -56, -2, -90, 0]
    ax.plot(T, h, color=MERAH, lw=2.6)
    for b in [12, 50, 85]:
        ax.axhline(b, color=ABU, lw=1, ls="--")
    for y, lab in [(6, "I"), (31, "II"), (67.5, "III"), (98, "IV")]:
        ax.text(-112, y, lab, fontsize=14, fontweight="bold", color=NAVY, va="center")
    ax.set_xlim(-120, 30); ax.set_ylim(0, 110)
    ax.set_xlabel("Suhu (°C)"); ax.set_ylabel("Ketinggian (km)")
    ax.grid(True, axis="x")
    simpan(fig, "09a-11")


# ---------- 09b-08: orbit elips komet ----------
def g09b08():
    fig, ax = plt.subplots(figsize=(5.8, 3.0))
    a, rp = 4.0, 1.0
    c = a - rp; b = np.sqrt(a * a - c * c)
    ax.add_patch(Ellipse((0, 0), 2 * a, 2 * b, fill=False, ec=BIRU, lw=2.2))
    sun = (c, 0)  # fokus kanan, perihelion di x=a
    ax.add_patch(Circle(sun, 0.28, fc=KUNING, ec=OREN, lw=1.5))
    ax.text(c - 0.2, 0.45, "Matahari", ha="center", va="bottom", fontsize=12, color=NAVY)
    ax.plot(a, 0, "o", color=NAVY, ms=6); ax.plot(-a, 0, "o", color=NAVY, ms=6)
    ax.text(a + 0.15, 0.2, "Perihelion", fontsize=12, color=NAVY, ha="left")
    ax.text(-a - 0.15, 0.25, "Aphelion", fontsize=12, color=NAVY, ha="right")
    ax.annotate("", xy=(a, -0.15), xytext=(c, -0.15), arrowprops=dict(arrowstyle="<->", color=MERAH, lw=1.3))
    ax.text((a + c) / 2, -0.3, "1 SA", ha="center", va="top", fontsize=12, color=MERAH)
    ax.annotate("", xy=(-a, -1.0), xytext=(c, -1.0), arrowprops=dict(arrowstyle="<->", color=MERAH, lw=1.3))
    ax.text((c - a) / 2, -1.12, "7 SA", ha="center", va="top", fontsize=12, color=MERAH)
    ax.plot([c, c], [-0.3, -1.0], color=GARIS, lw=1, ls=":")
    ax.set_xlim(-6.2, 6.4); ax.set_ylim(-b - 0.3, b + 0.3)
    bersih(ax)
    simpan(fig, "09b-08")


# ---------- 10a-10: tinggi kecambah ----------
def g10a10():
    fig, ax = plt.subplots(figsize=(5, 3.4))
    hari = np.arange(1, 8)
    gelap = [1, 2.5, 4.5, 7, 9.5, 12, 14.5]
    terang = [1, 2, 3, 4, 5, 5.8, 6.5]
    ax.plot(hari, gelap, "o-", color=UNGU, lw=2.2, label="Tempat gelap")
    ax.plot(hari, terang, "s-", color=HIJAU, lw=2.2, label="Tempat terang")
    ax.set_xticks(hari); ax.set_yticks(range(0, 17, 2))
    ax.set_xlim(0.6, 7.4); ax.set_ylim(0, 16)
    ax.grid(True)
    ax.set_xlabel("Hari ke-"); ax.set_ylabel("Tinggi rata-rata (cm)")
    ax.legend(frameon=False, loc="upper left", fontsize=11)
    simpan(fig, "10a-10")


# ---------- 10a-15: CO2 dari ragi ----------
def g10a15():
    fig, ax = plt.subplots(figsize=(5, 3.2))
    suhu = ["10", "25", "35", "45", "60"]; co2 = [2, 8, 15, 9, 0]
    bars = ax.bar(suhu, co2, color=TOSCA, width=0.6)
    for bx, v in zip(bars, co2):
        ax.text(bx.get_x() + bx.get_width() / 2, v + 0.3, str(v), ha="center", va="bottom", fontsize=11, color=NAVY)
    ax.set_ylim(0, 18)
    ax.set_xlabel("Suhu air (°C)"); ax.set_ylabel("Volume CO₂ dalam 10 menit (mL)")
    simpan(fig, "10a-15")


if __name__ == "__main__":
    for f in [g08b07, g08b08, g08b12, g08c07, g08c09, g08d07, g08d08, g08d12, g09a08, g09a11, g09b08, g10a10, g10a15]:
        f()
    print("selesai")
