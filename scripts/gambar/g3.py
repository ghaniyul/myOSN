# -*- coding: utf-8 -*-
"""Gambar soal course 06a, 06b, 06c, 07a, 07b, 08a. Jalankan: python scripts/gambar/g3.py"""
import sys
sys.path.insert(0, r"C:/Users/user/Documents/myOSN/scripts")
from gaya_gambar import *  # noqa: F401,F403
import numpy as np
from matplotlib.patches import Rectangle, Circle, FancyArrowPatch, Arc, Polygon


def panah(ax, x1, y1, x2, y2, warna=NAVY, lw=1.3, gaya="<|-|>", ms=10):
    ax.add_patch(FancyArrowPatch((x1, y1), (x2, y2), arrowstyle=gaya, mutation_scale=ms, color=warna, lw=lw))


# ---------------- 06a-06: grafik y-t getaran ----------------
def g06a_06():
    fig, ax = plt.subplots(figsize=(5.6, 3.0))
    t = np.linspace(0, 1.0, 600)
    ax.plot(t, 4 * np.sin(2 * np.pi * t / 0.5), color=BIRU, lw=2.2)
    ax.axhline(0, color=ABU, lw=0.9)
    ax.set_xticks(np.arange(0, 1.01, 0.125))
    ax.set_xticklabels([f"{v:.3f}".rstrip("0").rstrip(".").replace(".", ",") for v in np.arange(0, 1.01, 0.125)], fontsize=10)
    ax.set_yticks([-4, -2, 0, 2, 4])
    ax.grid(True)
    ax.set_xlim(0, 1.0); ax.set_ylim(-5, 5)
    ax.set_xlabel("t (s)"); ax.set_ylabel("y (cm)")
    return simpan(fig, "06a-06")


# ---------------- 06a-11: grafik F-x dua pegas ----------------
def g06a_11():
    fig, ax = plt.subplots(figsize=(4.8, 3.6))
    x = np.linspace(0, 8, 50)
    ax.plot(x[x <= 4], 2 * x[x <= 4], color=MERAH, lw=2.2)
    ax.plot(x, 1 * x, color=BIRU, lw=2.2)
    ax.text(0.9, 6.3, "Pegas A", color=MERAH, fontsize=12, fontweight="bold")
    ax.text(6.3, 5.0, "Pegas B", color=BIRU, fontsize=12, fontweight="bold")
    ax.set_xticks(range(0, 9)); ax.set_yticks(range(0, 9))
    ax.grid(True)
    ax.set_xlim(0, 8); ax.set_ylim(0, 8.5)
    ax.set_xlabel("pertambahan panjang Δx (cm)"); ax.set_ylabel("gaya F (N)")
    return simpan(fig, "06a-11")


# ---------------- 06a-13: bandul dengan paku ----------------
def g06a_13():
    fig, ax = plt.subplots(figsize=(4.6, 4.6))
    ax.set_aspect("equal"); ax.axis("off")
    ax.add_patch(Rectangle((-0.9, 0), 1.8, 0.1, color=ABU, hatch="////", fill=False, lw=0))
    ax.plot([-0.9, 0.9], [0, 0], color=NAVY, lw=2)
    O = (0, 0); L = 1.6; Lp = 1.2
    ax.plot([0, 0], [0, -L], color=NAVY, lw=1.6)
    ax.add_patch(Circle((0, -L), 0.07, color=MERAH, zorder=5))
    # paku
    ax.add_patch(Circle((0, -Lp), 0.03, color=KUNING, ec=NAVY, zorder=6))
    ax.text(0.08, -Lp + 0.02, "paku", fontsize=11, color=NAVY, va="center")
    # ayunan kiri (tali penuh) dan kanan (tali pendek)
    th = np.radians(12)
    ax.plot([0, -L * np.sin(th)], [0, -L * np.cos(th)], color=ABU, lw=1.1, ls="--")
    ax.add_patch(Circle((-L * np.sin(th), -L * np.cos(th)), 0.07, color=MERAH, alpha=0.35))
    a = np.linspace(-th, 0, 30)
    ax.plot(-L * np.sin(-a), -L * np.cos(a), color=ABU, lw=1, ls=":")
    th2 = np.radians(25)
    r = L - Lp
    ax.plot([0, r * np.sin(th2)], [-Lp, -Lp - r * np.cos(th2)], color=ABU, lw=1.1, ls="--")
    ax.add_patch(Circle((r * np.sin(th2), -Lp - r * np.cos(th2)), 0.07, color=MERAH, alpha=0.35))
    b = np.linspace(0, th2, 30)
    ax.plot(r * np.sin(b), -Lp - r * np.cos(b), color=ABU, lw=1, ls=":")
    # ukuran
    panah(ax, -0.55, 0, -0.55, -Lp)
    ax.text(-0.6, -Lp / 2, "1,2 m", ha="right", va="center", fontsize=12)
    panah(ax, -0.55, -Lp, -0.55, -L)
    ax.text(-0.6, -(Lp + L) / 2, "0,4 m", ha="right", va="center", fontsize=12)
    ax.plot([-0.62, 0.0], [-Lp, -Lp], color=GARIS, lw=0.8, ls="--")
    ax.plot([-0.62, 0.0], [-L, -L], color=GARIS, lw=0.8, ls="--")
    ax.text(0.06, -0.04, "O", fontsize=11, va="top")
    ax.set_xlim(-1.05, 0.95); ax.set_ylim(-1.8, 0.2)
    return simpan(fig, "06a-13")


# ---------------- 06b-02: gelombang tali 1,5 gelombang ----------------
def g06b_02():
    fig, ax = plt.subplots(figsize=(5.8, 2.6))
    ax.axis("off")
    x = np.linspace(0, 90, 600)
    ax.plot(x, 3 * np.sin(2 * np.pi * x / 60), color=BIRU, lw=2.4)
    ax.plot([90, 112], [0, 0], color=BIRU, lw=2.4)
    ax.plot([0, 90], [0, 0], color=GARIS, lw=0.8, ls="--", zorder=0)
    ax.add_patch(Rectangle((-5, -1.2), 5, 2.4, color=NAVY))
    ax.text(-2.5, -2.3, "sumber", ha="center", va="top", fontsize=11)
    panah(ax, 0, -5.2, 90, -5.2)
    ax.text(45, -5.6, "90 cm", ha="center", va="top", fontsize=12)
    ax.plot([90, 90], [-4.6, -0.3], color=ABU, lw=0.8, ls=":")
    ax.set_xlim(-8, 115); ax.set_ylim(-7.5, 4.5)
    return simpan(fig, "06b-02")


# ---------------- 06b-09: pola stasioner Melde 3 perut ----------------
def g06b_09():
    fig, ax = plt.subplots(figsize=(5.8, 3.0))
    ax.set_aspect("equal"); ax.axis("off")
    Ltot = 1.5
    x = np.linspace(0, Ltot, 600)
    env = 0.11 * np.abs(np.sin(3 * np.pi * x / Ltot))
    ax.fill_between(x, -env, env, color=AIR, alpha=0.8)
    ax.plot(x, 0.11 * np.sin(3 * np.pi * x / Ltot), color=BIRU, lw=2)
    ax.plot(x, -0.11 * np.sin(3 * np.pi * x / Ltot), color=BIRU, lw=1.2, ls="--")
    ax.add_patch(Rectangle((-0.22, -0.1), 0.2, 0.2, color=NAVY))
    ax.text(-0.12, -0.16, "vibrator\n50 Hz", ha="center", va="top", fontsize=10.5)
    ax.add_patch(Circle((Ltot + 0.05, 0), 0.05, fc="white", ec=NAVY, lw=1.6))
    ax.plot([Ltot + 0.1, Ltot + 0.1], [0, -0.38], color=NAVY, lw=1.3)
    ax.add_patch(Rectangle((Ltot + 0.04, -0.5), 0.12, 0.12, color=ABU))
    ax.text(Ltot + 0.2, -0.44, "beban", va="center", fontsize=10.5)
    panah(ax, 0, 0.22, Ltot, 0.22)
    ax.text(Ltot / 2, 0.25, "1,5 m", ha="center", va="bottom", fontsize=12)
    ax.set_xlim(-0.3, 1.95); ax.set_ylim(-0.6, 0.38)
    return simpan(fig, "06b-09")


# ---------------- 06b-12: titik pada gelombang berjalan ----------------
def g06b_12():
    fig, ax = plt.subplots(figsize=(5.6, 2.9))
    ax.axis("off")
    lam = 4.0
    x = np.linspace(-0.3, 5.3, 600)
    ax.plot(x, np.sin(2 * np.pi * x / lam), color=BIRU, lw=2.4)
    ax.axhline(0, color=GARIS, lw=0.9, ls="--")
    for nama, xp in [("P", 0), ("Q", 1), ("R", 2), ("S", 3)]:
        yp = np.sin(2 * np.pi * xp / lam)
        ax.add_patch(Circle((xp, yp), 0.09, color=MERAH, zorder=5))
        dy = 0.22 if yp >= 0 else -0.22
        ax.text(xp, yp + dy, nama, ha="center", va="bottom" if yp >= 0 else "top", fontsize=13, fontweight="bold")
    panah(ax, 3.6, 1.15, 5.0, 1.15, gaya="-|>", lw=1.6, ms=14)
    ax.text(4.3, 1.25, "arah rambat", ha="center", va="bottom", fontsize=11)
    ax.set_xlim(-0.5, 5.4); ax.set_ylim(-1.45, 1.7)
    return simpan(fig, "06b-12")


# ---------------- 06c-03: empat tampilan osiloskop ----------------
def g06c_03():
    fig, axs = plt.subplots(2, 2, figsize=(5.6, 4.0))
    data = {"P": (2, 2), "Q": (1, 4), "R": (2, 4), "S": (1, 2)}
    t = np.linspace(0, 1, 800)
    for ax, (nama, (A, n)) in zip(axs.flat, data.items()):
        ax.plot(t, A * np.sin(2 * np.pi * n * t), color=TOSCA, lw=2)
        ax.set_xlim(0, 1); ax.set_ylim(-2.6, 2.6)
        ax.set_xticks(np.linspace(0, 1, 9)); ax.set_yticks([-2, -1, 0, 1, 2])
        ax.set_xticklabels([]); ax.set_yticklabels([])
        ax.tick_params(length=0)
        ax.grid(True)
        for s in ax.spines.values():
            s.set_visible(True); s.set_color(ABU)
        ax.set_facecolor(LATAR)
        ax.set_title(nama, fontsize=13, fontweight="bold", pad=3)
    fig.tight_layout(h_pad=1.0, w_pad=1.0)
    return simpan(fig, "06c-03")


# ---------------- 06c-08: tabung resonansi ----------------
def g06c_08():
    fig, ax = plt.subplots(figsize=(5.0, 4.3))
    ax.set_aspect("equal"); ax.axis("off")
    H = 80; w = 10
    for i, (x0, Lk, judul) in enumerate([(0, 18, "resonansi ke-1"), (50, 54, "resonansi ke-2")]):
        ax.add_patch(Rectangle((x0, H - 100), w, 100, fc="none", ec=NAVY, lw=1.6))
        ax.add_patch(Rectangle((x0, H - 100), w, 100 - Lk, fc=AIR, ec="none"))
        ax.plot([x0, x0 + w], [H - Lk, H - Lk], color=BIRU, lw=1.6)
        panah(ax, x0 + w + 3, H, x0 + w + 3, H - Lk)
        ax.text(x0 + w + 5, H - Lk / 2, f"{Lk} cm", va="center", fontsize=12)
        ax.text(x0 + w / 2, H - 104, judul, ha="center", va="top", fontsize=11)
        # garpu tala
        gx = x0 + w / 2
        ax.plot([gx - 2, gx - 2], [H + 3, H + 15], color=ABU, lw=2.5)
        ax.plot([gx + 2, gx + 2], [H + 3, H + 15], color=ABU, lw=2.5)
        ax.plot([gx - 2, gx + 2], [H + 15, H + 15], color=ABU, lw=2.5)
        ax.plot([gx, gx], [H + 15, H + 22], color=ABU, lw=2.5)
    ax.text(30, H + 25, "garpu tala 480 Hz", ha="center", fontsize=11)
    ax.text(5, H - 92, "air", ha="center", fontsize=10.5, color=NAVY)
    ax.text(55, H - 92, "air", ha="center", fontsize=10.5, color=NAVY)
    ax.set_xlim(-10, 76); ax.set_ylim(H - 112, H + 30)
    return simpan(fig, "06c-08")


# ---------------- 07a-11: grafik 1/s' terhadap 1/s ----------------
def g07a_11():
    fig, ax = plt.subplots(figsize=(4.8, 4.0))
    s = np.array([25, 30, 40, 60, 100.0])
    sp = 1 / (1 / 20 - 1 / s)
    ax.plot([0, 0.05], [0.05, 0], color=ABU, lw=1.2, ls="--")
    ax.plot(1 / s, 1 / sp, "o", color=MERAH, ms=7, zorder=5)
    ax.set_xlim(0, 0.06); ax.set_ylim(0, 0.06)
    tk = np.arange(0, 0.061, 0.01)
    lab = [f"{v:.2f}".replace(".", ",") for v in tk]
    ax.set_xticks(tk); ax.set_xticklabels(lab, fontsize=10)
    ax.set_yticks(tk); ax.set_yticklabels(lab, fontsize=10)
    ax.grid(True)
    ax.set_xlabel("1/s (cm⁻¹)"); ax.set_ylabel("1/s' (cm⁻¹)")
    return simpan(fig, "07a-11")


# ---------------- 07a-13: susunan dua lensa ----------------
def lensa_cembung(ax, x, h, warna=BIRU):
    yy = np.linspace(-h, h, 100)
    lebar = 0.9
    xx = lebar * (1 - (yy / h) ** 2)
    ax.fill_betweenx(yy, x - xx, x + xx, color=AIR, ec=warna, lw=1.4)


def g07a_13():
    fig, ax = plt.subplots(figsize=(5.8, 2.8))
    ax.axis("off")
    ax.axhline(0, color=ABU, lw=0.9)
    panah(ax, -15, 0, -15, 4, warna=UNGU, gaya="-|>", lw=2.2, ms=14)
    ax.text(-15, 4.4, "benda", ha="center", va="bottom", fontsize=11)
    lensa_cembung(ax, 0, 6)
    lensa_cembung(ax, 40, 6)
    ax.text(0, 6.6, "lensa 1\nf = 10 cm", ha="center", va="bottom", fontsize=11)
    ax.text(40, 6.6, "lensa 2\nf = 5 cm", ha="center", va="bottom", fontsize=11)
    panah(ax, -15, -3.5, 0, -3.5)
    ax.text(-7.5, -4.1, "15 cm", ha="center", va="top", fontsize=12)
    panah(ax, 0, -3.5, 40, -3.5)
    ax.text(20, -4.1, "40 cm", ha="center", va="top", fontsize=12)
    ax.set_xlim(-20, 58); ax.set_ylim(-6.5, 10.5)
    return simpan(fig, "07a-13")


# ---------------- 07b-11: pola intensitas celah ganda ----------------
def g07b_11():
    fig = plt.figure(figsize=(5.8, 3.6))
    ax0 = fig.add_axes([0.1, 0.78, 0.86, 0.14])
    ax = fig.add_axes([0.1, 0.18, 0.86, 0.55])
    dy = 2.2
    y = np.linspace(-7.5, 7.5, 2000)
    env = np.sinc(y / 9.0) ** 2
    I = np.cos(np.pi * y / dy) ** 2 * env
    ax0.imshow(I[None, :], aspect="auto", cmap="Reds_r" if False else "inferno", extent=[-7.5, 7.5, 0, 1])
    ax0.set_xticks([]); ax0.set_yticks([])
    ax0.set_title("pola pada layar", fontsize=11, pad=3)
    ax.plot(y, I, color=MERAH, lw=2)
    tk = np.arange(-6.6, 6.61, 2.2)
    ax.set_xticks(tk)
    ax.set_xticklabels([f"{v:.1f}".replace(".", ",").replace("-", "−") for v in tk], fontsize=10)
    ax.set_yticks([])
    ax.set_xlim(-7.5, 7.5); ax.set_ylim(0, 1.08)
    ax.grid(True, axis="x")
    ax.set_xlabel("posisi pada layar y (mm)"); ax.set_ylabel("intensitas")
    return simpan(fig, "07b-11")


# ---------------- 08a-09: garis medan dua muatan ----------------
def g08a_09():
    qs = [(-1.0, 0.0, 2.0), (1.0, 0.0, -1.0)]

    def E(p):
        ex = ey = 0.0
        for x0, y0, q in qs:
            dx, dy = p[0] - x0, p[1] - y0
            r3 = (dx * dx + dy * dy) ** 1.5
            ex += q * dx / r3; ey += q * dy / r3
        return np.array([ex, ey])

    fig, ax = plt.subplots(figsize=(5.4, 4.0))
    ax.set_aspect("equal"); ax.axis("off")
    n = 16
    for k in range(n):
        a = 2 * np.pi * (k + 0.5) / n
        p = np.array([-1 + 0.06 * np.cos(a), 0.06 * np.sin(a)])
        pts = [p.copy()]
        for _ in range(6000):
            e = E(p); e = e / np.linalg.norm(e)
            p = p + 0.006 * e
            pts.append(p.copy())
            if np.hypot(p[0] - 1, p[1]) < 0.06 or abs(p[0]) > 3.2 or abs(p[1]) > 2.4:
                break
        pts = np.array(pts)
        ax.plot(pts[:, 0], pts[:, 1], color=BIRU, lw=1.1)
        # panah di tengah lintasan
        m = min(len(pts) // 3, 140)
        if len(pts) > m + 2:
            ax.add_patch(FancyArrowPatch(tuple(pts[m]), tuple(pts[m + 2]), arrowstyle="-|>", mutation_scale=11, color=BIRU, lw=0))
    ax.add_patch(Circle((-1, 0), 0.13, color=MERAH, zorder=5))
    ax.add_patch(Circle((1, 0), 0.13, color=MERAH, zorder=5))
    ax.text(-1, -0.18, "P", ha="center", va="top", fontsize=14, fontweight="bold", zorder=6,
            bbox=dict(fc="white", ec="none", pad=0.5))
    ax.text(1, -0.18, "Q", ha="center", va="top", fontsize=14, fontweight="bold", zorder=6,
            bbox=dict(fc="white", ec="none", pad=0.5))
    ax.set_xlim(-3.0, 3.0); ax.set_ylim(-2.2, 2.2)
    return simpan(fig, "08a-09")


# ---------------- 08a-10: bola bermuatan pada tali ----------------
def g08a_10():
    fig, ax = plt.subplots(figsize=(4.6, 4.0))
    ax.set_aspect("equal"); ax.axis("off")
    ax.plot([-3.5, 2.5], [0, 0], color=NAVY, lw=2)
    for xx in np.arange(-3.4, 2.5, 0.4):
        ax.plot([xx, xx + 0.3], [0, 0.3], color=ABU, lw=1)
    L = 4.0
    th = np.radians(45)
    bx, by = -L * np.sin(th), -L * np.cos(th)
    ax.plot([0, bx], [0, by], color=NAVY, lw=1.5)
    ax.plot([0, 0], [0, -2.2], color=ABU, lw=1, ls="--")
    ax.add_patch(Arc((0, 0), 2.0, 2.0, theta1=270 - 45, theta2=270, color=NAVY, lw=1.2))
    ax.text(-0.42, -1.32, "45°", fontsize=12, ha="center")
    ax.add_patch(Circle((bx, by), 0.28, color=MERAH, zorder=5))
    ax.text(bx - 0.4, by, "A", ha="right", va="center", fontsize=13, fontweight="bold")
    cx = bx + 3.0
    ax.add_patch(Circle((cx, by), 0.28, color=MERAH, zorder=5))
    ax.plot([cx, cx], [by - 0.28, by - 1.4], color=ABU, lw=3)
    ax.text(cx + 0.4, by, "B", ha="left", va="center", fontsize=13, fontweight="bold")
    ax.text(cx + 0.25, by - 1.0, "penyangga\nisolator", fontsize=10, va="center")
    panah(ax, bx, by + 0.6, cx, by + 0.6)
    ax.text((bx + cx) / 2, by + 0.7, "3 cm", ha="center", va="bottom", fontsize=12)
    ax.set_xlim(-3.7, 2.6); ax.set_ylim(-4.6, 0.5)
    return simpan(fig, "08a-10")


if __name__ == "__main__":
    for f in [g06a_06, g06a_11, g06a_13, g06b_02, g06b_09, g06b_12, g06c_03, g06c_08,
              g07a_11, g07a_13, g07b_11, g08a_09, g08a_10]:
        print(f())
