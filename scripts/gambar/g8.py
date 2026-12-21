# -*- coding: utf-8 -*-
"""Gambar soal course 15g, 15h, 16a, 16b, 16c, 16d, 16e, 17a."""
import sys
sys.path.insert(0, r"C:/Users/user/Documents/myOSN/scripts")
from gaya_gambar import *  # noqa
import numpy as np
from matplotlib.patches import Rectangle, Circle, Ellipse, FancyBboxPatch


# ---------- 15g-07: respons antibodi primer dan sekunder ----------
def g15g_07():
    t = np.linspace(0, 56, 600)

    def kurva(t0, lag, tp, puncak, turun):
        y = np.full_like(t, 0.05)
        m = t >= t0 + lag
        naik = (t >= t0 + lag) & (t <= t0 + tp)
        y[naik] = 0.05 * (puncak / 0.05) ** ((t[naik] - t0 - lag) / (tp - lag))
        sesudah = t > t0 + tp
        y[sesudah] = np.maximum(puncak * np.exp(-(t[sesudah] - t0 - tp) / turun), 0.05)
        return y

    x1 = kurva(0, 5, 13, 1.0, 8)
    x2 = kurva(28, 2, 6, 60, 14)
    antiX = np.maximum(x1, x2)
    antiY = kurva(28, 5, 13, 1.0, 8)
    fig, ax = plt.subplots(figsize=(5.6, 3.4))
    ax.plot(t, antiX, color=BIRU, lw=2.4, label="anti-X")
    ax.plot(t, antiY, color=MERAH, lw=2.4, ls="--", label="anti-Y")
    ax.set_yscale("log")
    ax.set_ylim(0.03, 300)
    ax.set_xlim(0, 56)
    ax.set_xticks(range(0, 57, 7))
    ax.set_xlabel("Hari ke-")
    ax.set_ylabel("Konsentrasi antibodi\n(relatif, skala log)")
    for x, s in [(0, "suntik X"), (28, "suntik X dan Y")]:
        ax.axvline(x, color=ABU, lw=1, ls=":")
        ax.text(x + 0.6, 180, s, fontsize=10.5, color=NAVY, va="center")
    ax.legend(loc="lower right", frameon=False, fontsize=11)
    simpan(fig, "15g-07")


# ---------- 15g-11: hitung jenis leukosit empat pasien ----------
def g15g_11():
    pasien = ["P", "Q", "R", "S"]
    jenis = ["Neutrofil", "Limfosit", "Monosit", "Eosinofil", "Basofil"]
    data = np.array([[84, 10, 4, 2, 0], [52, 26, 6, 15, 1], [30, 60, 7, 2, 1], [60, 32, 5, 2, 1]])
    fig, ax = plt.subplots(figsize=(6, 3.4))
    w = 0.16
    x = np.arange(4)
    for j in range(5):
        b = ax.bar(x + (j - 2) * w, data[:, j], w, color=WARNA[j], label=jenis[j])
        for xi, v in zip(x + (j - 2) * w, data[:, j]):
            ax.text(xi, v + 1.2, str(v), ha="center", va="bottom", fontsize=9.5)
    ax.set_xticks(x)
    ax.set_xticklabels([f"Pasien {p}" for p in pasien])
    ax.set_ylabel("Persen dari total leukosit (%)")
    ax.set_ylim(0, 95)
    ax.legend(ncol=5, fontsize=10, frameon=False, loc="upper center", bbox_to_anchor=(0.5, 1.15),
              handlelength=1.0, columnspacing=0.9)
    simpan(fig, "15g-11")


# ---------- 15h-07: hormon siklus menstruasi ----------
def g15h_07():
    d = np.linspace(1, 28, 400)
    g = lambda mu, s, a: a * np.exp(-((d - mu) ** 2) / (2 * s ** 2))
    fsh = 1.0 + g(3, 2.5, 0.8) + g(13.5, 0.9, 1.4)
    lh = 0.8 + g(14, 0.7, 6.0)
    est = 0.6 + g(12.5, 2.0, 3.0) + g(21, 2.8, 1.5)
    pro = 0.3 + g(21, 3.0, 4.0)
    fig, (a1, a2) = plt.subplots(2, 1, figsize=(5.6, 4.6), sharex=True)
    a1.plot(d, fsh, color=TOSCA, lw=2.2)
    a1.plot(d, lh, color=UNGU, lw=2.2, ls="--")
    a1.text(4.5, 2.05, "P", fontsize=13, color=TOSCA, fontweight="bold")
    a1.text(15.2, 5.6, "Q", fontsize=13, color=UNGU, fontweight="bold")
    a1.set_ylabel("Kadar\n(relatif)")
    a1.set_title("Hormon dari hipofisis anterior", fontsize=12, loc="left")
    a1.set_yticks([])
    a2.plot(d, est, color=OREN, lw=2.2)
    a2.plot(d, pro, color=MERAH, lw=2.2, ls="--")
    a2.text(9.6, 3.2, "R", fontsize=13, color=OREN, fontweight="bold")
    a2.text(23.6, 3.9, "S", fontsize=13, color=MERAH, fontweight="bold")
    a2.set_ylabel("Kadar\n(relatif)")
    a2.set_title("Hormon dari ovarium", fontsize=12, loc="left")
    a2.set_yticks([])
    a2.set_xlabel("Hari siklus")
    a2.set_xticks([1, 7, 14, 21, 28])
    a2.set_xlim(1, 28)
    fig.tight_layout()
    simpan(fig, "15h-07")


# ---------- 16a-09: Meselson-Stahl ----------
def g16a_09():
    fig, ax = plt.subplots(figsize=(5.2, 3.6))
    ax.set_xlim(0, 10)
    ax.set_ylim(0, 10)
    ax.axis("off")
    yb = {"ringan": 7.4, "sedang": 5.6, "berat": 3.8}
    tabung = [("Generasi 0\n(medium ¹⁵N)", {"berat": 1.0}),
              ("Generasi 1\n(medium ¹⁴N)", {"sedang": 1.0}),
              ("Generasi 2\n(medium ¹⁴N)", {"sedang": 0.5, "ringan": 0.5})]
    for i, (lab, pita) in enumerate(tabung):
        x = 1.4 + i * 2.6
        ax.add_patch(FancyBboxPatch((x - 0.55, 1.6), 1.1, 7.4, boxstyle="round,pad=0.02,rounding_size=0.5",
                                    fc=AIR, ec=NAVY, lw=1.4))
        for k, f in pita.items():
            ax.add_patch(Rectangle((x - 0.5, yb[k] - 0.14), 1.0, 0.28, fc=NAVY, alpha=0.35 + 0.65 * f, ec="none"))
        ax.text(x, 1.15, lab, ha="center", va="top", fontsize=10.5)
    for k, y in yb.items():
        ax.plot([7.9, 8.3], [y, y], color=ABU, lw=1)
        nama = {"ringan": "DNA ringan\n(¹⁴N/¹⁴N)", "sedang": "DNA sedang\n(¹⁵N/¹⁴N)", "berat": "DNA berat\n(¹⁵N/¹⁵N)"}[k]
        ax.text(8.4, y, nama, va="center", fontsize=10.5)
    ax.text(0.2, 9.6, "atas tabung", fontsize=10, color=ABU)
    simpan(fig, "16a-09")


# ---------- 16b-07: kandungan DNA per sel ----------
def g16b_07():
    tx = [0, 3, 6, 10, 11, 14, 15, 18]
    ty = [2, 2, 4, 4, 2, 2, 1, 1]
    fig, ax = plt.subplots(figsize=(5.6, 3.2))
    ax.plot(tx, ty, color=BIRU, lw=2.6)
    ax.set_xlim(0, 18)
    ax.set_ylim(0, 4.8)
    ax.set_yticks([1, 2, 3, 4])
    ax.set_yticklabels(["1c", "2c", "3c", "4c"])
    ax.set_xticks([])
    ax.set_xlabel("Waktu")
    ax.set_ylabel("Kandungan DNA per sel")
    for x, y, s in [(1.5, 2.2, "P"), (4.1, 3.2, "Q"), (8, 4.2, "R"), (12.5, 2.2, "S"), (16.5, 1.2, "T")]:
        ax.text(x, y, s, fontsize=13, fontweight="bold", color=NAVY, ha="center")
    simpan(fig, "16b-07")


# ---------- 16b-08: jumlah sel tiap fase pada ujung akar ----------
def g16b_08():
    fase = ["Interfase", "Profase", "Metafase", "Anafase", "Telofase"]
    n = [420, 30, 10, 8, 12]
    fig, ax = plt.subplots(figsize=(5.4, 3.2))
    b = ax.bar(fase, n, color=[ABU, BIRU, TOSCA, OREN, UNGU], width=0.6)
    for r, v in zip(b, n):
        ax.text(r.get_x() + r.get_width() / 2, v + 6, str(v), ha="center", fontsize=11)
    ax.set_ylabel("Jumlah sel")
    ax.set_ylim(0, 470)
    simpan(fig, "16b-08")


# ---------- 16b-10: sel 2n hewan sedang membelah (anafase I) ----------
def kromosom_x(ax, x, y, panjang, warna, arah):
    """Kromosom dua kromatid (bentuk X) dengan sentromer menghadap kutub (arah +1 atas, -1 bawah)."""
    yc = y + arah * 0.3 * panjang
    for s in (-1, 1):
        ax.plot([x - s * 0.32 * panjang, x + s * 0.16 * panjang],
                [yc - arah * 0.64 * panjang, yc + arah * 0.32 * panjang], color=warna, lw=6,
                solid_capstyle="round", zorder=3)
    ax.add_patch(Circle((x, yc), 0.13, color=NAVY, zorder=5))
    return yc


def g16b_10():
    fig, ax = plt.subplots(figsize=(4.4, 4.4))
    ax.set_xlim(-5, 5)
    ax.set_ylim(-5, 5)
    ax.set_aspect("equal")
    ax.axis("off")
    ax.add_patch(Ellipse((0, 0), 8.2, 9.4, fc=LATAR, ec=NAVY, lw=1.8))
    atas, bawah = (0, 3.8), (0, -3.8)
    PINK, BIRU2 = "#e07aa6", BIRU
    pos_atas = [(-0.9, 2.1, 1.4, PINK), (1.0, 2.1, 0.8, BIRU2)]
    pos_bawah = [(-0.9, -2.1, 1.4, BIRU2), (1.0, -2.1, 0.8, PINK)]
    for (x, y, p, w) in pos_atas:
        yc = kromosom_x(ax, x, y, p, w, +1)
        ax.plot([atas[0], x], [atas[1], yc], color=ABU, lw=1.0, zorder=2)
    for (x, y, p, w) in pos_bawah:
        yc = kromosom_x(ax, x, y, p, w, -1)
        ax.plot([bawah[0], x], [bawah[1], yc], color=ABU, lw=1.0, zorder=2)
    for k in (atas, bawah):
        for a in np.linspace(0, 2 * np.pi, 9)[:-1]:
            ax.plot([k[0], k[0] + 0.5 * np.cos(a)], [k[1], k[1] + 0.5 * np.sin(a)], color=ABU, lw=1)
        ax.add_patch(Circle(k, 0.15, color=ABU))
    simpan(fig, "16b-10")


# ---------- 16c-08: data F2 warna bunga ----------
def g16c_08():
    fig, ax = plt.subplots(figsize=(4.4, 3.2))
    b = ax.bar(["Ungu", "Putih"], [357, 283], color=[UNGU, "#d9d4e6"], edgecolor=NAVY, width=0.55)
    for r, v in zip(b, [357, 283]):
        ax.text(r.get_x() + r.get_width() / 2, v + 8, str(v), ha="center", fontsize=12)
    ax.set_ylabel("Jumlah tanaman F2")
    ax.set_ylim(0, 420)
    simpan(fig, "16c-08")


# ---------- silsilah ----------
def orang(ax, x, y, pria, sakit=False, label="", tanya=False, s=0.6):
    fc = NAVY if sakit else "white"
    if pria:
        ax.add_patch(Rectangle((x - s / 2, y - s / 2), s, s, fc=fc, ec=NAVY, lw=1.6, zorder=3))
    else:
        ax.add_patch(Circle((x, y), s / 2, fc=fc, ec=NAVY, lw=1.6, zorder=3))
    if tanya:
        ax.text(x, y, "?", ha="center", va="center", fontsize=13, fontweight="bold", zorder=4)
    if label:
        ax.text(x, y - s / 2 - 0.12, label, ha="center", va="top", fontsize=10.5)


def nikah(ax, x1, x2, y):
    ax.plot([x1, x2], [y, y], color=NAVY, lw=1.4, zorder=1)


def anak(ax, xm, y_ortu, xs, y_anak):
    ym = (y_ortu + y_anak) / 2
    ax.plot([xm, xm], [y_ortu, ym], color=NAVY, lw=1.4, zorder=1)
    ax.plot([min(xs), max(xs)], [ym, ym], color=NAVY, lw=1.4, zorder=1)
    for x in xs:
        ax.plot([x, x], [ym, y_anak], color=NAVY, lw=1.4, zorder=1)


def legenda(ax, x, y, teks):
    ax.add_patch(Rectangle((x, y - 0.15), 0.3, 0.3, fc="white", ec=NAVY, lw=1.3))
    ax.add_patch(Circle((x + 0.55, y), 0.15, fc="white", ec=NAVY, lw=1.3))
    ax.text(x + 0.85, y, "normal", va="center", fontsize=10.5)
    ax.add_patch(Rectangle((x, y - 0.65), 0.3, 0.3, fc=NAVY, ec=NAVY, lw=1.3))
    ax.add_patch(Circle((x + 0.55, y - 0.5), 0.15, fc=NAVY, ec=NAVY, lw=1.3))
    ax.text(x + 0.85, y - 0.5, teks, va="center", fontsize=10.5)


def g16d_07():
    fig, ax = plt.subplots(figsize=(5.2, 3.0))
    ax.set_xlim(-0.5, 7.2)
    ax.set_ylim(-0.6, 3.0)
    ax.set_aspect("equal")
    ax.axis("off")
    nikah(ax, 1.0, 3.0, 2.3)
    orang(ax, 1.0, 2.3, True, label="I-1")
    orang(ax, 3.0, 2.3, False, label="I-2")
    anak(ax, 2.0, 2.3, [0.5, 2.0, 3.5], 0.6)
    orang(ax, 0.5, 0.6, True, label="II-1")
    orang(ax, 2.0, 0.6, False, sakit=True, label="II-2")
    orang(ax, 3.5, 0.6, True, label="II-3")
    legenda(ax, 4.8, 2.3, "menderita")
    simpan(fig, "16d-07")


def g16d_13():
    fig, ax = plt.subplots(figsize=(5.4, 4.0))
    ax.set_xlim(-0.6, 7.4)
    ax.set_ylim(-1.3, 4.0)
    ax.set_aspect("equal")
    ax.axis("off")
    nikah(ax, 1.0, 3.0, 3.3)
    orang(ax, 1.0, 3.3, True, label="I-1")
    orang(ax, 3.0, 3.3, False, label="I-2")
    anak(ax, 2.0, 3.3, [1.0, 3.0], 1.6)
    orang(ax, 1.0, 1.6, True, sakit=True, label="II-1")
    orang(ax, 3.0, 1.6, False, label="II-2")
    nikah(ax, 3.0, 4.6, 1.6)
    orang(ax, 4.6, 1.6, True, label="II-3")
    anak(ax, 3.8, 1.6, [3.8], -0.1)
    orang(ax, 3.8, -0.1, True, label="III-1", tanya=True)
    legenda(ax, 5.4, 3.3, "hemofilia")
    simpan(fig, "16d-13")


# ---------- 16e-11: mutasi kromosom ----------
def kromosom_seg(ax, x0, y, huruf, warna, sentromer_setelah, h=0.5, w=0.42):
    x = x0
    for i, (hf, wr) in enumerate(zip(huruf, warna)):
        ax.add_patch(Rectangle((x, y - h / 2), w, h, fc=wr, ec=NAVY, lw=1.1))
        ax.text(x + w / 2, y, hf, ha="center", va="center", fontsize=11, fontweight="bold", color=NAVY)
        x += w
        if i == sentromer_setelah:
            ax.add_patch(Circle((x + 0.11, y), 0.13, fc=NAVY, ec=NAVY))
            x += 0.22
    return x


def g16e_11():
    K1 = "#cfe8fb"
    K2 = "#fde2c6"
    fig, ax = plt.subplots(figsize=(6.0, 4.2))
    ax.set_xlim(0, 10)
    ax.set_ylim(0, 7.2)
    ax.axis("off")
    ax.text(0.1, 6.7, "Normal", fontsize=12, fontweight="bold", color=NAVY)
    kromosom_seg(ax, 1.9, 6.7, "ABCDEFGH", [K1] * 8, 2)
    kromosom_seg(ax, 1.9, 5.9, "MNOPQR", [K2] * 6, 2)
    ax.text(0.1, 4.5, "Mutan 1", fontsize=12, fontweight="bold", color=NAVY)
    kromosom_seg(ax, 1.9, 4.5, "ABCDGH", [K1] * 6, 2)
    ax.text(0.1, 3.3, "Mutan 2", fontsize=12, fontweight="bold", color=NAVY)
    kromosom_seg(ax, 1.9, 3.3, "ABCDEFEFGH", [K1] * 10, 2)
    ax.text(0.1, 1.9, "Mutan 3", fontsize=12, fontweight="bold", color=NAVY)
    kromosom_seg(ax, 1.9, 1.9, "ABCDEQR", [K1] * 5 + [K2] * 2, 2)
    kromosom_seg(ax, 1.9, 1.1, "MNOPFGH", [K2] * 4 + [K1] * 3, 2)
    ax.text(6.9, 6.3, "● = sentromer", fontsize=10.5, color=ABU)
    simpan(fig, "16e-11")


# ---------- 17a-13: sidik jari DNA kasus ayah biologis ----------
def g17a_13():
    lajur = {"Ibu": [10, 22, 35, 48, 60, 72], "Anak": [10, 18, 35, 44, 60, 66],
             "Pria P": [18, 26, 40, 50, 74, 82], "Pria Q": [18, 28, 44, 55, 66, 78],
             "Pria R": [5, 30, 44, 55, 70, 80]}
    fig, ax = plt.subplots(figsize=(5.2, 4.0))
    ax.set_xlim(-0.6, len(lajur) - 0.4)
    ax.set_ylim(88, -6)
    ax.axis("off")
    ax.add_patch(Rectangle((-0.55, -2), len(lajur) + 0.1, 89, fc="#eef2f7", ec=GARIS))
    for i, (nama, pita) in enumerate(lajur.items()):
        ax.add_patch(Rectangle((i - 0.3, -1.5), 0.6, 2.2, fc="white", ec=ABU, lw=1))
        for p in pita:
            ax.add_patch(Rectangle((i - 0.3, p - 0.9), 0.6, 1.8, fc=NAVY, ec="none"))
        ax.text(i, -3.2, nama, ha="center", va="bottom", fontsize=11)
    ax.annotate("", xy=(len(lajur) - 0.48, 84), xytext=(len(lajur) - 0.48, 4),
                arrowprops=dict(arrowstyle="->", color=MERAH, lw=1.4))
    ax.text(len(lajur) - 0.55, 86.5, "arah gerak DNA (ke kutub +)", ha="right", va="center", fontsize=10, color=MERAH)
    simpan(fig, "17a-13")


# ---------- 17a-14: pH susu selama fermentasi yogurt ----------
def g17a_14():
    t = np.linspace(0, 10, 200)
    def ph(akhir, k):
        return akhir + (6.6 - akhir) * np.exp(-k * t)
    fig, ax = plt.subplots(figsize=(5.4, 3.4))
    ax.plot(t, ph(6.3, 0.05), color=BIRU, lw=2.2, label="4 °C")
    ax.plot(t, ph(4.6, 0.12), color=TOSCA, lw=2.2, ls="-.", label="25 °C")
    ax.plot(t, ph(4.1, 0.45), color=MERAH, lw=2.4, label="43 °C")
    ax.plot(t, np.full_like(t, 6.6) - 0.0, color=ABU, lw=2.2, ls="--", label="70 °C")
    ax.set_xlabel("Lama pemeraman (jam)")
    ax.set_ylabel("pH susu")
    ax.set_ylim(3.8, 7.0)
    ax.set_xlim(0, 10)
    ax.legend(frameon=False, fontsize=11, loc="lower center", ncol=4, bbox_to_anchor=(0.5, 1.0))
    ax.yaxis.set_major_formatter(plt.FuncFormatter(lambda v, _: f"{v:.1f}".replace(".", ",")))
    simpan(fig, "17a-14")


if __name__ == "__main__":
    for f in [g15g_07, g15g_11, g15h_07, g16a_09, g16b_07, g16b_08, g16b_10, g16c_08,
              g16d_07, g16d_13, g16e_11, g17a_13, g17a_14]:
        f()
        print("ok", f.__name__)
