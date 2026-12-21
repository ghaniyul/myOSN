# -*- coding: utf-8 -*-
"""Gambar soal course 04a, 04b, 04c, 04d, 04e, 05a. Jalankan: python scripts/gambar/g2.py"""
import sys
sys.path.insert(0, r"C:/Users/user/Documents/myOSN/scripts")
from gaya_gambar import *  # noqa
import numpy as np
from matplotlib.patches import Circle, Rectangle, Polygon, FancyArrowPatch, Arc


def panah(ax, x0, y0, x1, y1, warna=NAVY, lw=1.6, ms=12):
    ax.add_patch(FancyArrowPatch((x0, y0), (x1, y1), arrowstyle="-|>", mutation_scale=ms, color=warna, lw=lw))


def grafik_dasar(ax, xmax, ymax, xl, yl, xt, yt):
    ax.set_xlim(0, xmax); ax.set_ylim(min(0, ax.get_ylim()[0]), ymax)
    ax.set_xticks(xt); ax.set_yticks(yt)
    ax.grid(True); ax.set_axisbelow(True)
    ax.set_xlabel(xl); ax.set_ylabel(yl)


# ---------------- 04a ----------------
def g04a_05():
    fig, ax = plt.subplots(figsize=(5, 3.2))
    t = [0, 2, 5, 7]; s = [0, 6, 6, 0]
    ax.plot(t, s, color=BIRU, lw=2.4)
    ax.set_ylim(0, 8)
    grafik_dasar(ax, 8, 8, "t (s)", "s (m)", range(0, 9), range(0, 9, 2))
    ax.set_title("Grafik posisi terhadap waktu")
    return simpan(fig, "04a-05")


def g04a_08():
    fig, ax = plt.subplots(figsize=(5, 3.2))
    t = [0, 4, 12, 16]; v = [0, 10, 10, 0]
    ax.plot(t, v, color=MERAH, lw=2.4)
    ax.set_ylim(0, 12)
    grafik_dasar(ax, 17, 12, "t (s)", "v (m/s)", range(0, 17, 2), range(0, 13, 2))
    ax.set_title("Grafik kecepatan terhadap waktu")
    return simpan(fig, "04a-08")


def g04a_13():
    fig, ax = plt.subplots(figsize=(5, 3.3))
    t = np.linspace(0, 12, 50)
    ax.plot(t, 10 + 0 * t, color=BIRU, lw=2.4, label="Mobil P")
    ax.plot(t, t, color=MERAH, lw=2.4, label="Mobil Q")
    ax.set_ylim(0, 14)
    grafik_dasar(ax, 12.5, 14, "t (s)", "v (m/s)", range(0, 13, 2), range(0, 15, 2))
    ax.legend(loc="upper left", frameon=False)
    ax.set_title("Kecepatan mobil P dan Q (mulai dari titik yang sama)")
    return simpan(fig, "04a-13")


# ---------------- 04b ----------------
def g04b_08():
    fig, ax = plt.subplots(figsize=(5.6, 3.2))
    tt = np.linspace(0, 1.6, 200)
    ax.plot(6 * tt, 8 * tt - 5 * tt ** 2, color=GARIS, lw=1.5, zorder=1)
    tp = np.arange(0, 1.61, 0.2)
    ax.scatter(6 * tp, 8 * tp - 5 * tp ** 2, s=55, color=BIRU, zorder=3, edgecolor=NAVY)
    ax.set_xlim(-0.2, 10.2); ax.set_ylim(0, 4)
    ax.set_xticks(np.arange(0, 10.1, 1.2)); ax.set_yticks(np.arange(0, 4.1, 0.8))
    ax.set_xticklabels([f"{x:.1f}".replace(".", ",") for x in np.arange(0, 10.1, 1.2)])
    ax.set_yticklabels([f"{y:.1f}".replace(".", ",") for y in np.arange(0, 4.1, 0.8)])
    ax.grid(True); ax.set_axisbelow(True)
    ax.set_xlabel("x (m)"); ax.set_ylabel("y (m)")
    ax.set_title("Foto stroboskop bola, selang antarfoto 0,2 s")
    return simpan(fig, "04b-08")


def g04b_14():
    fig, ax = plt.subplots(figsize=(5, 4))
    # tangga: puncak di (0,0), tiap anak tangga 20 cm x 20 cm
    xs, ys = [-0.3, 0], [0, 0]
    for n in range(1, 6):
        xs += [0.2 * (n - 1), 0.2 * n]; ys += [-0.2 * n, -0.2 * n]
        xs[-2] = 0.2 * (n - 1)
    pts = [(-0.3, 0), (0, 0)]
    for n in range(1, 6):
        pts += [(0.2 * (n - 1), -0.2 * n), (0.2 * n, -0.2 * n)]
    pts += [(1.0, -1.15), (-0.3, -1.15)]
    ax.add_patch(Polygon(pts, closed=True, facecolor=LATAR, edgecolor=NAVY, lw=1.5))
    for n in range(1, 6):
        ax.text(0.2 * n - 0.1, -0.2 * n - 0.07, f"{n}", ha="center", va="center", fontsize=11, color=ABU)
    ax.add_patch(Circle((-0.04, 0.035), 0.035, color=MERAH, zorder=4))
    panah(ax, 0.0, 0.035, 0.2, 0.035, warna=MERAH)
    ax.text(0.1, 0.09, "1,5 m/s", ha="center", fontsize=11, color=MERAH)
    # ukuran
    ax.annotate("", xy=(0.2, -0.27), xytext=(0.4, -0.27), arrowprops=dict(arrowstyle="<->", color=ABU))
    ax.text(0.3, -0.31, "20 cm", ha="center", va="top", fontsize=10, color=ABU)
    ax.annotate("", xy=(0.44, -0.2), xytext=(0.44, -0.4), arrowprops=dict(arrowstyle="<->", color=ABU))
    ax.text(0.46, -0.3, "20 cm", ha="left", va="center", fontsize=10, color=ABU)
    ax.text(-0.25, -0.6, "angka = nomor\nanak tangga", fontsize=10, color=ABU, ha="left")
    ax.set_xlim(-0.32, 1.05); ax.set_ylim(-1.17, 0.18); ax.set_aspect("equal"); ax.axis("off")
    return simpan(fig, "04b-14")


def g04b_13():
    fig, ax = plt.subplots(figsize=(5.6, 3))
    ax.add_patch(Rectangle((-8, -25), 8, 25, facecolor=LATAR, edgecolor=NAVY, lw=1.5))
    ax.plot([-8, 85], [-25, -25], color=NAVY, lw=1.5)
    t = np.linspace(0, 5, 100)
    ax.plot(15 * t, 20 * t - 5 * t ** 2, ls="--", color=BIRU, lw=1.6)
    panah(ax, 0, 0, 9, 12, warna=MERAH, lw=2)
    ax.add_patch(Arc((0, 0), 10, 10, theta1=0, theta2=53, color=ABU))
    ax.plot([0, 8], [0, 0], color=ABU, lw=0.8, ls=":")
    ax.text(5.6, 1.6, "53°", fontsize=11, color=ABU)
    ax.text(-1, 11, "25 m/s", fontsize=11, color=MERAH, ha="right")
    ax.annotate("", xy=(-10, 0), xytext=(-10, -25), arrowprops=dict(arrowstyle="<->", color=ABU))
    ax.text(-11, -12.5, "25 m", ha="right", va="center", fontsize=11, color=ABU)
    ax.text(70, -23, "?", fontsize=13, color=NAVY)
    ax.set_xlim(-20, 86); ax.set_ylim(-28, 24); ax.set_aspect("equal"); ax.axis("off")
    return simpan(fig, "04b-13")


# ---------------- 04c ----------------
def g04c_11():
    fig, ax = plt.subplots(figsize=(5.4, 3.4))
    A = (0, 0); B = (4.2, 0)
    RA, RB, RC = 0.4, 1.2, 2.0
    ax.add_patch(Circle(B, RC, facecolor="#fde9c4", edgecolor=OREN, lw=1.8))
    ax.add_patch(Circle(B, RB, facecolor="#d7efe9", edgecolor=TOSCA, lw=1.8))
    ax.add_patch(Circle(A, RA, facecolor=AIR, edgecolor=BIRU, lw=1.8))
    d = B[0] - A[0]
    ang = np.arcsin((RB - RA) / d)
    for sg in (1, -1):
        x0 = A[0] - RA * np.sin(ang); y0 = sg * RA * np.cos(ang)
        x1 = B[0] - RB * np.sin(ang); y1 = sg * RB * np.cos(ang)
        ax.plot([x0, x1], [y0, y1], color=NAVY, lw=1.8)
    for c in (A, B):
        ax.add_patch(Circle(c, 0.06, color=NAVY, zorder=5))
    ax.text(0, -0.6, "A", ha="center", va="top", fontsize=13, fontweight="bold", color=BIRU)
    ax.text(4.2, -0.65, "B", ha="center", va="center", fontsize=13, fontweight="bold", color=TOSCA)
    ax.text(4.2, -1.6, "C", ha="center", va="center", fontsize=13, fontweight="bold", color=OREN)
    ax.text(1.6, 1.05, "sabuk", fontsize=11, color=NAVY, ha="center")
    ax.text(-0.9, -2.35, "rA = 10 cm,  rB = 30 cm,  rC = 50 cm (C seporos dengan B)", fontsize=11, color=NAVY, va="top")
    ax.set_xlim(-1.0, 6.4); ax.set_ylim(-2.9, 2.1); ax.set_aspect("equal"); ax.axis("off")
    return simpan(fig, "04c-11")


def g04c_15():
    fig, ax = plt.subplots(figsize=(5.4, 2.8))
    x = np.linspace(-30, 30, 300)
    y = np.where(np.abs(x) < 20, np.sqrt(np.maximum(40 ** 2 - x ** 2, 0)) - np.sqrt(40 ** 2 - 20 ** 2), 0)
    ax.fill_between(x, -3, y, color="#e6dccb")
    ax.plot(x, y, color=NAVY, lw=1.6)
    top = 40 - np.sqrt(40 ** 2 - 20 ** 2)
    ax.add_patch(Rectangle((-3, top + 0.2), 6, 2.2, facecolor=BIRU, edgecolor=NAVY, lw=1.2))
    ax.add_patch(Circle((-1.8, top + 0.3), 0.6, color=NAVY)); ax.add_patch(Circle((1.8, top + 0.3), 0.6, color=NAVY))
    panah(ax, 3.5, top + 1.3, 9, top + 1.3, warna=MERAH)
    ax.text(9.5, top + 1.3, "10 m/s", va="center", fontsize=11, color=MERAH)
    ax.text(0, -1.8, "puncak bukit berbentuk busur lingkaran, R = 40 m", ha="center", fontsize=11, color=ABU)
    ax.set_xlim(-30, 30); ax.set_ylim(-3, top + 4); ax.set_aspect("equal"); ax.axis("off")
    return simpan(fig, "04c-15")


# ---------------- 04d ----------------
def katrol_atap(ax, x, y, r, warna=ABU):
    ax.add_patch(Circle((x, y), r, facecolor="white", edgecolor=NAVY, lw=1.6, zorder=3))
    ax.add_patch(Circle((x, y), r * 0.15, color=NAVY, zorder=4))


def g04d_07():
    fig, ax = plt.subplots(figsize=(3.6, 4))
    ax.add_patch(Rectangle((-1.5, 4.0), 3, 0.25, facecolor=ABU, edgecolor=NAVY))
    ax.plot([0, 0], [4.0, 3.5], color=NAVY, lw=1.6)
    katrol_atap(ax, 0, 3.2, 0.5)
    ax.plot([-0.5, -0.5], [3.2, 1.4], color=NAVY, lw=1.4)
    ax.plot([0.5, 0.5], [3.2, 2.1], color=NAVY, lw=1.4)
    ax.add_patch(Rectangle((-0.95, 0.6), 0.9, 0.8, facecolor=BIRU, edgecolor=NAVY))
    ax.add_patch(Rectangle((0.1, 1.45), 0.8, 0.65, facecolor=MERAH, edgecolor=NAVY))
    ax.text(-0.5, 1.0, "3 kg", ha="center", va="center", color="white", fontsize=12)
    ax.text(0.5, 1.775, "2 kg", ha="center", va="center", color="white", fontsize=12)
    ax.text(0, 0.1, "tali ringan, katrol licin dan ringan", ha="center", fontsize=10, color=ABU)
    ax.set_xlim(-1.7, 1.7); ax.set_ylim(0, 4.3); ax.set_aspect("equal"); ax.axis("off")
    return simpan(fig, "04d-07")


def g04d_11():
    fig, ax = plt.subplots(figsize=(5, 3.2))
    ax.plot([0, 2, 5, 8], [0, 6, 6, 0], color=TOSCA, lw=2.4)
    ax.set_ylim(0, 8)
    grafik_dasar(ax, 9, 8, "t (s)", "v (m/s)", range(0, 10), range(0, 9, 2))
    ax.set_title("Grafik v-t benda bermassa 2 kg")
    return simpan(fig, "04d-11")


def g04d_15():
    fig, ax = plt.subplots(figsize=(3.6, 4.4))
    ax.add_patch(Rectangle((-1.6, 4.6), 3.2, 0.25, facecolor=ABU, edgecolor=NAVY))
    ax.plot([0, 0], [4.6, 4.2], color=NAVY, lw=1.6)
    katrol_atap(ax, 0, 3.9, 0.35)
    ax.plot([-0.35, -0.35], [3.9, 1.0], color=NAVY, lw=1.4)
    ax.plot([0.35, 0.35], [3.9, 2.3], color=NAVY, lw=1.4)  # ujung tali dipegang tangan
    ax.add_patch(Rectangle((-1.1, 0.85), 2.2, 0.18, facecolor=OREN, edgecolor=NAVY))
    # orang (sederhana)
    ax.add_patch(Circle((0.75, 2.35), 0.2, facecolor=KUNING, edgecolor=NAVY))
    ax.plot([0.75, 0.75], [2.15, 1.45], color=NAVY, lw=2.5)
    ax.plot([0.75, 0.55, 0.55], [1.45, 1.45, 1.03], color=NAVY, lw=2.5)
    ax.plot([0.75, 0.37], [2.0, 2.3], color=NAVY, lw=2.2)
    ax.text(-1.0, 0.55, "papan 20 kg", fontsize=10, color=ABU)
    ax.text(0.95, 2.6, "orang 60 kg", fontsize=10, color=ABU)
    ax.set_xlim(-1.7, 1.9); ax.set_ylim(0.3, 4.9); ax.set_aspect("equal"); ax.axis("off")
    return simpan(fig, "04d-15")


# ---------------- 04e ----------------
def g04e_06():
    fig, ax = plt.subplots(figsize=(5.4, 3))
    # lengan atas (vertikal) dan lengan bawah (mendatar)
    ax.add_patch(Rectangle((-0.6, 0), 1.2, 4.2, facecolor="#f5d6c0", edgecolor=NAVY, lw=1.2))
    ax.add_patch(Rectangle((0, -0.5), 7.5, 1.0, facecolor="#f5d6c0", edgecolor=NAVY, lw=1.2))
    ax.add_patch(Circle((0, 0), 0.18, color=NAVY, zorder=5))
    ax.text(-0.35, -0.95, "siku (T)", fontsize=11, ha="center")
    ax.plot([1.0, 0.25], [0.5, 3.6], color=MERAH, lw=3)
    ax.text(0.95, 2.6, "otot bisep", fontsize=11, color=MERAH)
    panah(ax, 1.0, 0.5, 1.0, 1.9, warna=MERAH)
    ax.add_patch(Circle((7.2, 1.1), 0.55, facecolor=BIRU, edgecolor=NAVY))
    ax.text(7.2, 1.1, "20 N", ha="center", va="center", color="white", fontsize=11)
    ax.annotate("", xy=(0, -1.5), xytext=(1.0, -1.5), arrowprops=dict(arrowstyle="<->", color=ABU))
    ax.text(0.5, -1.65, "5 cm", ha="center", va="top", fontsize=11, color=ABU)
    ax.annotate("", xy=(0, -2.3), xytext=(7.2, -2.3), arrowprops=dict(arrowstyle="<->", color=ABU))
    ax.text(3.6, -2.45, "35 cm", ha="center", va="top", fontsize=11, color=ABU)
    ax.set_xlim(-1.2, 8.2); ax.set_ylim(-3.1, 4.4); ax.set_aspect("equal"); ax.axis("off")
    return simpan(fig, "04e-06")


def g04e_07():
    fig, ax = plt.subplots(figsize=(3.8, 4.6))
    r = 0.3
    ax.add_patch(Rectangle((-1.0, 5.0), 2.6, 0.25, facecolor=ABU, edgecolor=NAVY))
    ax.plot([0.3, 0.3], [5.0, 4.3], color=NAVY, lw=1.8)
    ax.plot([-0.3, 0.9], [4.3, 4.3], color=NAVY, lw=4, solid_capstyle="round", zorder=2)  # blok atas
    T1, T2, M = (-0.3, 4.3), (0.9, 4.3), (0.3, 1.9)
    # tali: ujung diikat ke blok bawah (x=-0.6), naik ke T1, turun ke M, naik ke T2, turun ke tangan
    ax.plot([-0.6, -0.6], [1.6, 4.3], color=NAVY, lw=1.4, zorder=1)
    ax.plot([0.0, 0.0], [1.9, 4.3], color=NAVY, lw=1.4, zorder=1)
    ax.plot([0.6, 0.6], [1.9, 4.3], color=NAVY, lw=1.4, zorder=1)
    ax.plot([1.2, 1.2], [4.3, 2.5], color=MERAH, lw=1.6, zorder=1)
    panah(ax, 1.2, 2.6, 1.2, 2.0, warna=MERAH)
    ax.text(1.35, 2.1, "F", color=MERAH, fontsize=13, va="center")
    for c in (T1, T2, M):
        katrol_atap(ax, c[0], c[1], r)
    ax.plot([-0.6, 0.3], [1.6, 1.6], color=NAVY, lw=4, solid_capstyle="round", zorder=2)  # blok bawah
    ax.plot([0.3, 0.3], [1.6, 1.9], color=NAVY, lw=2, zorder=2)
    ax.plot([-0.15, -0.15], [1.6, 1.2], color=NAVY, lw=1.6)
    ax.add_patch(Rectangle((-0.75, 0.45), 1.2, 0.75, facecolor=BIRU, edgecolor=NAVY))
    ax.text(-0.15, 0.825, "900 N", ha="center", va="center", color="white", fontsize=12)
    ax.set_xlim(-1.1, 1.8); ax.set_ylim(0.3, 5.35); ax.set_aspect("equal"); ax.axis("off")
    return simpan(fig, "04e-07")


def g04e_10():
    fig, ax = plt.subplots(figsize=(5.6, 2.6))
    ax.add_patch(Rectangle((0, 0), 2.0, 0.07, facecolor=OREN, edgecolor=NAVY))
    ax.add_patch(Polygon([(0.5, 0), (0.42, -0.18), (0.58, -0.18)], closed=True, facecolor=ABU, edgecolor=NAVY))
    ax.add_patch(Rectangle((0.0, 0.07), 0.16, 0.16, facecolor=BIRU, edgecolor=NAVY))
    ax.text(0.08, 0.3, "400 N", ha="center", fontsize=11, color=BIRU)
    panah(ax, 2.0, 0.35, 2.0, 0.09, warna=MERAH)
    ax.text(2.0, 0.4, "F", ha="center", fontsize=13, color=MERAH)
    ax.annotate("", xy=(0, -0.28), xytext=(0.5, -0.28), arrowprops=dict(arrowstyle="<->", color=ABU))
    ax.text(0.25, -0.31, "0,5 m", ha="center", va="top", fontsize=11, color=ABU)
    ax.annotate("", xy=(0.5, -0.28), xytext=(2.0, -0.28), arrowprops=dict(arrowstyle="<->", color=ABU))
    ax.text(1.25, -0.31, "1,5 m", ha="center", va="top", fontsize=11, color=ABU)
    ax.text(1.25, 0.16, "batang homogen 2 m, berat 100 N", ha="center", fontsize=11, color=NAVY)
    ax.set_xlim(-0.1, 2.2); ax.set_ylim(-0.48, 0.5); ax.set_aspect("equal"); ax.axis("off")
    return simpan(fig, "04e-10")


# ---------------- 05a ----------------
def g05a_01():
    fig, ax = plt.subplots(figsize=(5.6, 2.6))
    h = 1.6
    bentuk = {
        "A": [(0, 0), (1.2, 0), (1.2, 2.0), (0, 2.0)],
        "B": [(1.9, 0), (2.6, 0), (3.3, 2.0), (1.2 + 0.0 + 0.0 + 0.0 + 0.0, 2.0)],
        "C": [(3.9, 0), (5.3, 0), (4.95, 2.0), (4.25, 2.0)],
    }
    bentuk["B"] = [(2.15, 0), (2.75, 0), (3.35, 2.0), (1.55, 2.0)]
    for k, pts in bentuk.items():
        pts = np.array(pts, float)
        # air hingga tinggi h: potong poligon
        x0b, x1b = pts[0, 0], pts[1, 0]; x1t, x0t = pts[2, 0], pts[3, 0]
        f = h / 2.0
        air = [(x0b, 0), (x1b, 0), (x1b + (x1t - x1b) * f, h), (x0b + (x0t - x0b) * f, h)]
        ax.add_patch(Polygon(air, closed=True, facecolor=AIR, edgecolor="none"))
        ax.plot(*np.array([pts[3], pts[0], pts[1], pts[2]]).T, color=NAVY, lw=1.8)
        ax.text(pts[:2, 0].mean(), -0.3, k, ha="center", va="top", fontsize=13, fontweight="bold")
    ax.plot([-0.2, 5.5], [h, h], ls="--", color=ABU, lw=1)
    ax.text(5.55, h, "permukaan air", va="center", fontsize=10, color=ABU)
    ax.set_xlim(-0.3, 6.6); ax.set_ylim(-0.7, 2.2); ax.set_aspect("equal"); ax.axis("off")
    return simpan(fig, "05a-01")


def g05a_07():
    fig, ax = plt.subplots(figsize=(4, 4))
    w = 0.6; gap = 1.2; xL = 0; xR = xL + w + gap
    yb = 0.8  # alas lengkung
    hm = 1.2; hair_diatas = 0.96
    y_batas = 2.0
    # dinding pipa
    for x in (xL, xL + w, xR, xR + w):
        ax.plot([x, x], [yb, 4.0], color=NAVY, lw=1.8)
    th = np.linspace(np.pi, 2 * np.pi, 60)
    cx = (xL + xR + w) / 2
    ax.plot(cx + (gap / 2 + w) * np.cos(th), yb + (gap / 2 + w) * np.sin(th), color=NAVY, lw=1.8)
    ax.plot(cx + (gap / 2) * np.cos(th), yb + (gap / 2) * np.sin(th), color=NAVY, lw=1.8)
    # isi air: bawah sampai batas di kanan, kiri sampai y_batas + 0.96
    thf = np.linspace(np.pi, 2 * np.pi, 60)
    outer = np.c_[cx + (gap / 2 + w) * np.cos(thf), yb + (gap / 2 + w) * np.sin(thf)]
    inner = np.c_[cx + (gap / 2) * np.cos(thf[::-1]), yb + (gap / 2) * np.sin(thf[::-1])]
    ax.add_patch(Polygon(np.vstack([outer, inner]), closed=True, facecolor=AIR, edgecolor="none"))
    ax.add_patch(Rectangle((xL, yb), w, y_batas + hair_diatas - yb, facecolor=AIR, edgecolor="none"))
    ax.add_patch(Rectangle((xR, yb), w, y_batas - yb, facecolor=AIR, edgecolor="none"))
    ax.add_patch(Rectangle((xR, y_batas), w, hm, facecolor="#f7dc8c", edgecolor="none"))
    ax.plot([xL - 0.2, xR + w + 0.2], [y_batas, y_batas], ls=":", color=ABU)
    xa = xR + w + 0.25
    ax.plot([xL, xa + 0.15], [y_batas + hair_diatas] * 2, ls="--", color=ABU, lw=0.9)
    ax.plot([xR, xa + 0.15], [y_batas + hm] * 2, ls="--", color=ABU, lw=0.9)
    ax.annotate("", xy=(xa, y_batas + hm), xytext=(xa, y_batas + hair_diatas),
                arrowprops=dict(arrowstyle="<->", color=MERAH, mutation_scale=8, shrinkA=0, shrinkB=0))
    ax.text(xa + 0.2, y_batas + hm + 0.05, "Δh = ?", va="bottom", fontsize=12, color=MERAH)
    ax.annotate("", xy=(xR - 0.12, y_batas), xytext=(xR - 0.12, y_batas + hm),
                arrowprops=dict(arrowstyle="<->", color=OREN, mutation_scale=9, shrinkA=0, shrinkB=0))
    ax.text(xR - 0.2, y_batas + hm / 2, "minyak\n12 cm", va="center", ha="right", fontsize=11, color=OREN)
    ax.text(xL - 0.1, 1.4, "air", ha="right", fontsize=11, color=BIRU)
    ax.text(xR + w + 0.1, y_batas - 0.15, "batas minyak-air", fontsize=10, color=ABU, va="top")
    ax.set_xlim(-0.8, 4.0); ax.set_ylim(-0.5, 4.1); ax.set_aspect("equal"); ax.axis("off")
    return simpan(fig, "05a-07")


def neraca(ax, x, bacaan, cairan=None, warna=None):
    ax.add_patch(Rectangle((x - 0.42, 3.0), 0.84, 1.6, facecolor=LATAR, edgecolor=NAVY))
    ax.text(x, 3.8, bacaan, ha="center", va="center", fontsize=12, color=NAVY, fontweight="bold")
    ax.plot([x, x], [3.0, 2.1], color=NAVY, lw=1.4)
    ax.add_patch(Rectangle((x - 0.3, 1.4), 0.6, 0.7, facecolor=ABU, edgecolor=NAVY, zorder=3))
    if cairan:
        ax.add_patch(Rectangle((x - 0.6, 0.2), 1.2, 2.3, facecolor=warna, edgecolor="none", alpha=0.8, zorder=1))
        ax.plot([x - 0.6, x - 0.6, x + 0.6, x + 0.6], [2.8, 0.2, 0.2, 2.8], color=NAVY, lw=1.6, zorder=4)
        ax.text(x, -0.2, cairan, ha="center", va="top", fontsize=11)
    else:
        ax.text(x, -0.2, "di udara", ha="center", va="top", fontsize=11)


def g05a_15():
    fig, ax = plt.subplots(figsize=(5.6, 3.2))
    neraca(ax, 0, "12 N")
    neraca(ax, 2.4, "8 N", "dalam air", AIR)
    neraca(ax, 4.8, "9 N", "dalam cairan X", "#f3e3b3")
    ax.set_xlim(-0.9, 5.7); ax.set_ylim(-0.8, 4.8); ax.set_aspect("equal"); ax.axis("off")
    return simpan(fig, "05a-15")


if __name__ == "__main__":
    for f in [g04a_05, g04a_08, g04a_13, g04b_08, g04b_13, g04b_14, g04c_11, g04c_15,
              g04d_07, g04d_11, g04d_15, g04e_06, g04e_07, g04e_10, g05a_01, g05a_07, g05a_15]:
        print(f())
