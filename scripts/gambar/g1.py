# -*- coding: utf-8 -*-
"""Gambar soal course 01a, 01b, 02a, 02b, 02c, 03a, 03b."""
import sys
sys.path.insert(0, r"C:/Users/user/Documents/myOSN/scripts")
from gaya_gambar import *  # noqa
import numpy as np
from matplotlib.patches import Rectangle, Circle, FancyArrowPatch, Ellipse


def jangka_sorong():
    # pembacaan 2,37 cm: nol nonius di 23,7 mm, garis nonius ke-7 berimpit dengan 30 mm
    fig, ax = plt.subplots(figsize=(6, 2.6))
    x0 = 23.7
    ax.add_patch(Rectangle((15, 0), 22, 2.2, fc=LATAR, ec=NAVY, lw=1.2))
    for mm in range(15, 37):
        h = 1.2 if mm % 10 == 0 else (0.9 if mm % 5 == 0 else 0.6)
        ax.plot([mm, mm], [0, h], color=NAVY, lw=1)
        if mm % 10 == 0:
            ax.text(mm, 1.35, str(mm // 10), ha="center", va="bottom", fontsize=13, color=NAVY)
    ax.text(15.2, 2.45, "skala utama (cm)", fontsize=11, color=ABU, va="bottom")
    ax.add_patch(Rectangle((x0 - 1.2, -2.2), 11.4, 2.2, fc="#fff6dc", ec=NAVY, lw=1.2))
    for k in range(11):
        x = x0 + 0.9 * k
        h = 1.0 if k in (0, 5, 10) else 0.6
        ax.plot([x, x], [0, -h], color=MERAH, lw=1)
        if k in (0, 5, 10):
            ax.text(x, -1.15, str(k), ha="center", va="top", fontsize=12, color=MERAH)
    ax.text(x0 + 4.5, -1.85, "skala nonius (10 bagian)", fontsize=11, color=ABU, ha="center", va="center")
    ax.set_xlim(14.5, 37.5); ax.set_ylim(-2.5, 3.1); ax.axis("off")
    simpan(fig, "01a-05")


def bandul():
    rng = np.random.default_rng(3)
    L = np.array([0.2, 0.4, 0.6, 0.8, 1.0])
    T2 = 4 * L + 0.2 + np.array([0.03, -0.04, 0.02, -0.02, 0.0])
    fig, ax = plt.subplots(figsize=(5, 3.6))
    xs = np.linspace(0, 1.1, 50)
    ax.plot(xs, 4 * xs + 0.2, color=BIRU, lw=1.6)
    ax.plot(L, T2, "o", color=MERAH, ms=6, zorder=3)
    ax.set_xlim(0, 1.1); ax.set_ylim(0, 5)
    ax.set_xticks([0, 0.2, 0.4, 0.6, 0.8, 1.0]); ax.set_xticklabels(["0", "0,2", "0,4", "0,6", "0,8", "1,0"])
    ax.set_yticks([0, 1, 2, 3, 4, 5])
    ax.grid(True)
    ax.set_xlabel("panjang tali terukur L (m)"); ax.set_ylabel("T² (s²)")
    ax.annotate("(0; 0,2)", (0, 0.2), (0.06, 0.75), fontsize=11, arrowprops=dict(arrowstyle="->", color=ABU))
    ax.annotate("(1,0; 4,2)", (1.0, 4.2), (0.62, 4.55), fontsize=11, arrowprops=dict(arrowstyle="->", color=ABU))
    simpan(fig, "01a-15")


def vektor_grid():
    fig, ax = plt.subplots(figsize=(5, 4))
    vek = [((0, 1), (3, 1), "a", BIRU), ((5, 0), (-1, 3), "b", MERAH), ((6, 4), (2, -1), "c", TOSCA)]
    for (x, y), (dx, dy), n, w in vek:
        ax.annotate("", (x + dx, y + dy), (x, y), arrowprops=dict(arrowstyle="-|>", color=w, lw=2.2, mutation_scale=16))
        ax.text(x + dx / 2 + (-0.55 if n == "b" else -0.1), y + dy / 2 + (0 if n == "b" else 0.3), n, fontsize=15, color=w, style="italic", fontweight="bold")
    ax.set_xlim(-0.5, 8.5); ax.set_ylim(-0.5, 5.5)
    ax.set_xticks(range(0, 9)); ax.set_yticks(range(0, 6))
    ax.grid(True); ax.set_aspect("equal")
    ax.tick_params(labelbottom=False, labelleft=False, length=0)
    for s in ax.spines.values(): s.set_visible(False)
    ax.text(8.4, -0.3, "1 kotak = 1 N", ha="right", va="top", fontsize=11, color=ABU)
    simpan(fig, "01b-07")


def kurva_pemanasan():
    t = [0, 3, 8, 20, 40, 44]
    T = [20, 80, 80, 218, 218, 250]
    fig, ax = plt.subplots(figsize=(5.4, 3.6))
    ax.plot(t, T, color=MERAH, lw=2)
    ax.set_xlim(0, 46); ax.set_ylim(0, 270)
    ax.set_xticks([0, 3, 8, 20, 40]); ax.set_yticks([20, 80, 218])
    for v in (80, 218):
        ax.axhline(v, color=GARIS, lw=0.8, ls="--", zorder=0)
    for v in (3, 8, 20, 40):
        ax.axvline(v, color=GARIS, lw=0.8, ls="--", zorder=0)
    ax.set_xlabel("waktu pemanasan (menit)"); ax.set_ylabel("suhu (°C)")
    simpan(fig, "02a-07")


def kromatografi():
    fig, ax = plt.subplots(figsize=(4, 5))
    ax.add_patch(Rectangle((1.2, 0), 2.6, 10, fc="#fbfaf5", ec=NAVY, lw=1.2))
    ax.plot([1.2, 3.8], [1, 1], color=NAVY, lw=1, ls="--")
    ax.plot([1.2, 3.8], [9, 9], color=BIRU, lw=1.4)
    ax.text(3.95, 1, "garis awal", va="center", fontsize=11)
    ax.text(3.95, 9, "batas pelarut", va="center", fontsize=11, color=BIRU)
    ax.add_patch(Ellipse((2.5, 3.0), 0.55, 0.38, fc=KUNING, ec="none"))
    ax.add_patch(Ellipse((2.5, 6.6), 0.55, 0.38, fc=UNGU, ec="none"))
    ax.add_patch(Circle((2.5, 1), 0.08, fc=NAVY))
    ax.text(2.5, 0.45, "X", ha="center", fontsize=12, fontweight="bold")
    # penggaris
    ax.add_patch(Rectangle((0, 0), 0.8, 10, fc="#fff6dc", ec=ABU, lw=1))
    for mm in range(0, 101):
        y = mm / 10
        w = 0.35 if mm % 10 == 0 else (0.25 if mm % 5 == 0 else 0.15)
        ax.plot([0.8 - w, 0.8], [y, y], color=NAVY, lw=0.6)
        if mm % 10 == 0:
            ax.text(0.3, y, str(mm // 10), fontsize=10, va="center", ha="center")
    ax.text(0.4, 10.35, "cm", ha="center", fontsize=10, color=ABU)
    ax.set_xlim(-0.1, 6.0); ax.set_ylim(-0.2, 10.7); ax.axis("off"); ax.set_aspect("equal")
    simpan(fig, "02a-14")


def laju_reaksi():
    t = np.linspace(0, 10, 200)
    fig, ax = plt.subplots(figsize=(5.4, 3.7))
    kur = [("I", 60, 0.45, BIRU, 4.0, -7), ("II", 60, 1.3, MERAH, 1.6, 6), ("III", 30, 0.25, TOSCA, 7.5, -6),
           ("IV", 120, 1.3, UNGU, 2.2, 6)]
    for n, vmax, k, w, tl, dy in kur:
        v = vmax * (1 - np.exp(-k * t))
        ax.plot(t, v, color=w, lw=2)
        vl = vmax * (1 - np.exp(-k * tl))
        ax.text(tl, vl + dy, n, color=w, fontsize=12, ha="left" if dy < 0 else "right", va="center", fontweight="bold")
    ax.set_xlim(0, 11); ax.set_ylim(0, 135)
    ax.set_xlabel("waktu (menit)"); ax.set_ylabel("volume CO₂ (mL)")
    ax.set_yticks([0, 30, 60, 90, 120])
    simpan(fig, "02b-10")


def grafik_TQ():
    Q = [0, 8.4, 75.6, 159.6]
    T = [-20, 0, 0, 100]
    fig, ax = plt.subplots(figsize=(5.4, 3.6))
    ax.plot(Q, T, color=MERAH, lw=2)
    ax.axhline(0, color=ABU, lw=0.8)
    ax.set_xlim(0, 170); ax.set_ylim(-30, 110)
    ax.set_xticks(Q); ax.set_xticklabels(["0", "8,4", "75,6", "159,6"])
    ax.set_yticks([-20, 0, 100])
    for v in Q[1:]:
        ax.axvline(v, color=GARIS, lw=0.8, ls="--", zorder=0)
    ax.set_xlabel("kalor yang diserap Q (kJ)"); ax.set_ylabel("suhu (°C)")
    simpan(fig, "02c-08")


def grafik_Fs():
    s = [0, 2, 6, 8]
    F = [0, 20, 20, 0]
    fig, ax = plt.subplots(figsize=(5.2, 3.3))
    ax.plot(s, F, color=BIRU, lw=2.2)
    ax.set_xlim(0, 9); ax.set_ylim(0, 25)
    ax.set_xticks(range(0, 9)); ax.set_yticks([0, 5, 10, 15, 20])
    ax.grid(True)
    ax.set_xlabel("posisi s (m)"); ax.set_ylabel("gaya F (N)")
    simpan(fig, "03a-07")


def loop():
    fig, ax = plt.subplots(figsize=(6, 3.8))
    # lintasan: turunan dari ketinggian 6 m ke dasar, lalu loop berjari-jari 2 m
    xs = np.linspace(0, 6, 100)
    ys = 6 * (1 + np.cos(np.pi * xs / 6)) / 2
    ax.plot(xs, ys, color=NAVY, lw=2.2)
    ax.plot([6, 12], [0, 0], color=NAVY, lw=2.2)
    th = np.linspace(-np.pi / 2, 3 * np.pi / 2, 200)
    ax.plot(9 + 2 * np.cos(th), 2 + 2 * np.sin(th), color=NAVY, lw=2.2)
    ax.add_patch(Rectangle((-0.35, 6.0), 0.7, 0.45, fc=KUNING, ec=NAVY, lw=1))
    ax.plot([9], [4], "o", color=MERAH, ms=6)
    ax.text(9, 4.3, "A", ha="center", fontsize=13, color=MERAH, fontweight="bold")
    ax.annotate("", (-0.9, 6), (-0.9, 0), arrowprops=dict(arrowstyle="<->", color=ABU))
    ax.text(-1.05, 3, "6 m", ha="right", va="center", fontsize=12)
    ax.annotate("", (9, 2), (11, 2), arrowprops=dict(arrowstyle="<-", color=ABU))
    ax.plot([9], [2], "o", color=ABU, ms=3)
    ax.text(10, 2.25, "R = 2 m", ha="center", fontsize=11)
    ax.plot([-1.5, 12.5], [0, 0], color=GARIS, lw=1, zorder=0)
    ax.text(0.5, 6.25, "kereta", fontsize=11, va="center")
    ax.set_xlim(-2.2, 12.5); ax.set_ylim(-0.4, 7); ax.set_aspect("equal"); ax.axis("off")
    simpan(fig, "03a-13")


def hydrilla():
    I = np.linspace(0, 10, 200)
    fig, ax = plt.subplots(figsize=(5.4, 3.7))
    base = 8 * I
    tinggi = np.minimum(base, 40 * np.tanh(base / 40) * 1.02)
    rendah = np.minimum(base, 20 * np.tanh(base / 20) * 1.04)
    ax.plot(I, tinggi, color=BIRU, lw=2, label="CO₂ 0,04%")
    ax.plot(I, rendah, color=MERAH, lw=2, label="CO₂ 0,01%")
    ax.plot([1], [8], "o", color=NAVY, ms=6); ax.text(1.1, 3.5, "P", fontsize=13, fontweight="bold")
    yq = float(np.interp(8, I, rendah))
    ax.plot([8], [yq], "o", color=NAVY, ms=6); ax.text(8, yq - 5.5, "Q", fontsize=13, fontweight="bold", ha="center")
    ax.set_xlim(0, 10.5); ax.set_ylim(0, 48)
    ax.set_xlabel("intensitas cahaya (satuan relatif)"); ax.set_ylabel("gelembung O₂ per menit")
    ax.legend(frameon=False, fontsize=11, loc="upper left")
    simpan(fig, "03b-08")


def inhibitor():
    S = np.linspace(0, 30, 300)
    fig, ax = plt.subplots(figsize=(5.4, 3.7))
    ax.plot(S, 100 * S / (0.5 + S), color=NAVY, lw=2, label="tanpa inhibitor")
    ax.plot(S, 100 * S / (2.5 + S), color=BIRU, lw=2, label="+ inhibitor X")
    ax.plot(S, 50 * S / (0.5 + S), color=MERAH, lw=2, label="+ inhibitor Y")
    ax.set_xlim(0, 31); ax.set_ylim(0, 105)
    ax.set_xlabel("konsentrasi substrat (satuan relatif)"); ax.set_ylabel("laju reaksi (%)")
    ax.legend(frameon=False, fontsize=11, loc="lower right")
    simpan(fig, "03b-14")


if __name__ == "__main__":
    for f in (jangka_sorong, bandul, vektor_grid, kurva_pemanasan, kromatografi, laju_reaksi,
              grafik_TQ, grafik_Fs, loop, hydrilla, inhibitor):
        f()
    print("selesai")
