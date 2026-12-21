# -*- coding: utf-8 -*-
"""Gambar soal untuk course 14b, 15a, 15b, 15c, 15d, 15e, 15f."""
import sys
sys.path.insert(0, r"C:/Users/user/Documents/myOSN/scripts")
from gaya_gambar import *  # noqa: F401,F403
import numpy as np
from matplotlib.patches import FancyBboxPatch, Rectangle, Circle, Polygon, FancyArrowPatch


# ---------- 14b-08: kurva pertumbuhan sigmoid ----------
def g14b_08():
    hari = [0, 5, 10, 15, 20, 25, 30, 35, 40]
    tinggi = [1, 2, 6, 18, 38, 52, 57, 59, 60]
    fig, ax = plt.subplots(figsize=(5.4, 3.4))
    ax.plot(hari, tinggi, "-o", color=HIJAU, lw=2, ms=6, mfc="white", mew=2)
    for x, y in zip(hari, tinggi):
        ax.annotate(f"{y}", (x, y), textcoords="offset points", xytext=(-4, 7), ha="right", fontsize=10, color=NAVY)
    ax.set_xlabel("Waktu (hari)")
    ax.set_ylabel("Tinggi tanaman (cm)")
    ax.set_xticks(hari)
    ax.set_ylim(0, 70)
    ax.set_xlim(-2, 42)
    ax.grid(True, axis="both")
    ax.set_axisbelow(True)
    simpan(fig, "14b-08")


# ---------- 14b-13: kurva baku uji koleoptil (Went) ----------
def g14b_13():
    c = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6]
    s = [0, 6, 12, 18, 24, 26, 26]
    fig, ax = plt.subplots(figsize=(5.2, 3.4))
    ax.plot(c, s, "-o", color=BIRU, lw=2, ms=5)
    ax.set_xlabel("Konsentrasi auksin dalam balok agar (mg/L)")
    ax.set_ylabel("Sudut lengkungan (°)")
    ax.set_xticks(np.arange(0, 0.65, 0.05))
    ax.set_xticklabels([f"{v:.2f}".replace(".", ",") if i % 2 == 0 else "" for i, v in enumerate(np.arange(0, 0.65, 0.05))])
    ax.set_yticks(range(0, 31, 3))
    ax.set_xlim(0, 0.62)
    ax.set_ylim(0, 30)
    ax.grid(True)
    ax.set_axisbelow(True)
    simpan(fig, "14b-13")


# ---------- 15a-08: aktivitas tiga enzim terhadap pH ----------
def g15a_08():
    ph = np.linspace(0, 12, 400)
    fig, ax = plt.subplots(figsize=(5.4, 3.3))
    for nama, opt, lebar, w, xl, ha in (("P", 2.0, 1.1, MERAH, 2.0, "center"), ("Q", 6.8, 1.2, BIRU, 6.6, "right"),
                                        ("R", 8.0, 1.0, TOSCA, 8.2, "left")):
        y = 100 * np.exp(-((ph - opt) / lebar) ** 2)
        ax.plot(ph, y, color=w, lw=2.2)
        ax.text(xl, 104, f"Enzim {nama}", ha=ha, fontsize=11, color=w, fontweight="bold")
    ax.set_xlabel("pH")
    ax.set_ylabel("Aktivitas relatif (%)")
    ax.set_xticks(range(0, 13))
    ax.set_ylim(0, 115)
    ax.set_xlim(0, 12)
    ax.grid(True, axis="x")
    ax.set_axisbelow(True)
    simpan(fig, "15a-08")


# ---------- 15a-14: persentase zat makanan yang belum tercerna ----------
def g15a_14():
    seg = ["Mulut", "Kerong-\nkongan", "Lambung", "Duo-\ndenum", "Jejunum\ndan ileum"]
    x = np.arange(0, 6)  # batas segmen
    # nilai di batas segmen 0..5
    X = [100, 80, 78, 75, 40, 2]
    Y = [100, 100, 100, 70, 35, 3]
    Z = [100, 100, 100, 98, 60, 5]
    fig, ax = plt.subplots(figsize=(5.8, 3.5))
    for i in range(5):
        if i % 2 == 0:
            ax.axvspan(i, i + 1, color=LATAR, zorder=0)
    ax.plot(x, X, color=BIRU, lw=2.4, label="X")
    ax.plot(x, Y, color=MERAH, lw=2.4, ls="--", label="Y")
    ax.plot(x, Z, color=TOSCA, lw=2.4, ls=":", label="Z")
    ax.set_xticks(np.arange(0.5, 5, 1))
    ax.set_xticklabels(seg, fontsize=10)
    ax.set_xlim(0, 5)
    ax.set_ylim(0, 110)
    ax.set_ylabel("Zat yang belum tercerna (%)")
    ax.legend(loc="lower left", fontsize=11, frameon=False)
    simpan(fig, "15a-14")


# ---------- 15b-08: rekaman EKG ----------
def g15b_08():
    t = np.linspace(0, 3.0, 3000)

    def gelombang(tt):
        y = np.zeros_like(tt)
        for r in (0.3, 1.1, 1.9, 2.7):
            y += 0.15 * np.exp(-((tt - (r - 0.16)) / 0.035) ** 2)  # P
            y += -0.12 * np.exp(-((tt - (r - 0.035)) / 0.010) ** 2)  # Q
            y += 1.2 * np.exp(-((tt - r) / 0.012) ** 2)  # R
            y += -0.25 * np.exp(-((tt - (r + 0.035)) / 0.012) ** 2)  # S
            y += 0.3 * np.exp(-((tt - (r + 0.25)) / 0.055) ** 2)  # T
        return y

    fig, ax = plt.subplots(figsize=(6.0, 2.6))
    ax.set_xticks(np.arange(0, 3.01, 0.2), minor=False)
    ax.set_xticks(np.arange(0, 3.01, 0.04), minor=True)
    ax.grid(True, which="major", color="#f0a8a0", lw=0.9)
    ax.grid(True, which="minor", color="#f8dcd8", lw=0.5)
    ax.plot(t, gelombang(t), color=NAVY, lw=1.6)
    ax.set_xlim(0, 3.0)
    ax.set_ylim(-0.5, 1.45)
    ax.set_yticks([])
    ax.spines["left"].set_visible(False)
    ax.set_xticklabels([f"{v:.1f}".replace(".", ",") for v in np.arange(0, 3.01, 0.2)], fontsize=10)
    ax.set_xlabel("Waktu (detik)")
    simpan(fig, "15b-08")


# ---------- 15b-13: tekanan dalam satu siklus jantung kiri ----------
def g15b_13():
    # titik kendali (waktu s, tekanan mmHg)
    tv = [0, 0.08, 0.11, 0.13, 0.18, 0.24, 0.30, 0.38, 0.43, 0.48, 0.52, 0.56, 0.65, 0.8]
    pv = [4, 6, 10, 12, 82, 115, 120, 108, 96, 40, 8, 3, 4, 4.5]
    ta = [0, 0.18, 0.24, 0.30, 0.38, 0.43, 0.45, 0.47, 0.6, 0.8]
    pa = [88, 80, 112, 117, 106, 96, 91, 95, 89, 84]
    tat = [0, 0.08, 0.11, 0.14, 0.3, 0.45, 0.52, 0.6, 0.8]
    pat = [5, 8, 11, 7, 8, 12, 9, 5, 6]
    tt = np.linspace(0, 0.8, 801)
    from scipy.interpolate import PchipInterpolator as P
    V = P(tv, pv)(tt); A = P(ta, pa)(tt); AT = P(tat, pat)(tt)
    fig, ax = plt.subplots(figsize=(5.8, 3.6))
    ax.plot(tt, A, color=MERAH, lw=2, label="Aorta")
    ax.plot(tt, V, color=NAVY, lw=2.2, label="Ventrikel kiri")
    ax.plot(tt, AT, color=TOSCA, lw=2, ls="--", label="Atrium kiri")

    def silang(f, g, a, b):
        idx = np.where((tt >= a) & (tt <= b))[0]
        d = f[idx] - g[idx]
        k = np.where(np.sign(d[:-1]) != np.sign(d[1:]))[0][0]
        return tt[idx[k]], f[idx[k]]

    titik = {
        "P": silang(V, AT, 0.10, 0.16),
        "Q": silang(V, A, 0.15, 0.22),
        "R": silang(V, A, 0.38, 0.47),
        "S": silang(V, AT, 0.47, 0.56),
    }
    off = {"P": (-14, 8), "Q": (-14, 6), "R": (6, 6), "S": (6, 6)}
    for k, (x, y) in titik.items():
        ax.plot(x, y, "o", color=KUNING, mec=NAVY, ms=8, zorder=5)
        ax.annotate(k, (x, y), textcoords="offset points", xytext=off[k], fontsize=12, fontweight="bold", color=NAVY)
    ax.set_xlabel("Waktu (detik)")
    ax.set_ylabel("Tekanan (mmHg)")
    ax.set_xlim(0, 0.8)
    ax.set_ylim(0, 135)
    ax.set_xticks(np.arange(0, 0.81, 0.1))
    ax.set_xticklabels([f"{v:.1f}".replace(".", ",") for v in np.arange(0, 0.81, 0.1)])
    ax.legend(loc="upper right", fontsize=10, frameon=False)
    simpan(fig, "15b-13")
    return titik


# ---------- 15c-08: spirogram ----------
def g15c_08():
    seg = []
    t0 = 0
    # 3 napas tidal antara 2300 dan 2800
    for _ in range(3):
        tt = np.linspace(0, 4, 120)
        seg.append((t0 + tt, 2550 - 250 * np.cos(2 * np.pi * tt / 4)))
        t0 += 4
    # inspirasi maksimum ke 5800, lalu ekspirasi maksimum ke 1200
    tt = np.linspace(0, 3, 90); seg.append((t0 + tt, 2300 + (5800 - 2300) * (1 - np.cos(np.pi * tt / 3)) / 2)); t0 += 3
    tt = np.linspace(0, 5, 150); seg.append((t0 + tt, 5800 - (5800 - 1200) * (1 - np.cos(np.pi * tt / 5)) / 2)); t0 += 5
    tt = np.linspace(0, 3, 90); seg.append((t0 + tt, 1200 + (2300 - 1200) * (1 - np.cos(np.pi * tt / 3)) / 2)); t0 += 3
    for _ in range(2):
        tt = np.linspace(0, 4, 120)
        seg.append((t0 + tt, 2550 - 250 * np.cos(2 * np.pi * tt / 4)))
        t0 += 4
    t = np.concatenate([s[0] for s in seg]); v = np.concatenate([s[1] for s in seg])
    fig, ax = plt.subplots(figsize=(5.8, 3.6))
    for lv in (1200, 2300, 2800, 5800):
        ax.axhline(lv, color=GARIS, lw=1, ls="--", zorder=0)
    ax.plot(t, v, color=BIRU, lw=2)
    ax.set_yticks([0, 1200, 2300, 2800, 5800])
    ax.set_yticklabels(["0", "1.200", "2.300", "2.800", "5.800"])
    ax.set_ylim(0, 6500)
    ax.set_xlim(0, t0)
    ax.set_xlabel("Waktu (detik)")
    ax.set_ylabel("Volume udara dalam paru (mL)")
    simpan(fig, "15c-08")


# ---------- 15c-13: kurva disosiasi oksihemoglobin ----------
def g15c_13():
    P = np.linspace(0, 110, 500)

    def S(p, p50, n=2.7):
        return 100 * p ** n / (p ** n + p50 ** n)

    p50n, p50g = 26.8, 33.42
    fig, ax = plt.subplots(figsize=(5.6, 3.8))
    ax.plot(P, S(P, p50n), color=BIRU, lw=2.4, label="Kurva 1: pH 7,4 (istirahat)")
    ax.plot(P, S(P, p50g), color=MERAH, lw=2.4, ls="--", label="Kurva 2: pH 7,2 (otot aktif)")
    pts = [("A", 100, S(100, p50n), BIRU, (-8, 8)), ("B", 40, S(40, p50n), BIRU, (-22, 4)),
           ("C", 20, S(20, p50g), MERAH, (6, -4))]
    for k, x, y, w, o in pts:
        ax.plot(x, y, "o", color=w, ms=7, zorder=5)
        ax.annotate(f"{k} ({round(y):d}%)", (x, y), textcoords="offset points", xytext=o, fontsize=11, color=NAVY,
                    ha="right" if o[0] < 0 else "left")
    for x in (20, 40, 100):
        ax.axvline(x, color=GARIS, lw=1, ls=":", zorder=0)
    ax.set_xlabel("PO₂ (mmHg)")
    ax.set_ylabel("Saturasi hemoglobin (%)")
    ax.set_xlim(0, 110)
    ax.set_ylim(0, 105)
    ax.set_xticks(range(0, 111, 10))
    ax.set_yticks(range(0, 101, 20))
    ax.legend(loc="lower right", fontsize=10, frameon=False)
    simpan(fig, "15c-13")
    return {k: S(x, p50n if w == BIRU else p50g) for k, x, y, w, o in pts}


# ---------- 15d-08: skema nefron bernomor ----------
def g15d_08():
    fig, ax = plt.subplots(figsize=(5.2, 4.4))
    ax.set_xlim(0, 10); ax.set_ylim(0, 10); ax.axis("off")
    # korteks / medula
    ax.add_patch(Rectangle((0, 5.6), 10, 4.4, color="#fbf3dc", zorder=0))
    ax.add_patch(Rectangle((0, 0), 10, 5.6, color="#f6e3e3", zorder=0))
    ax.text(0.2, 5.85, "Korteks", ha="left", fontsize=11, color=ABU)
    ax.text(0.2, 0.3, "Medula", ha="left", fontsize=11, color=ABU)
    lw = 7
    tub = "#e9a23b"
    # kapsul Bowman + glomerulus (1)
    ax.add_patch(Circle((2.0, 8.2), 0.85, fc="white", ec=tub, lw=4, zorder=3))
    th = np.linspace(0, 2 * np.pi, 60)
    for r, dx, dy in ((0.25, -0.2, 0.1), (0.22, 0.2, 0.15), (0.22, 0.0, -0.22), (0.18, 0.28, -0.15)):
        ax.plot(2.0 + dx + r * np.cos(th), 8.2 + dy + r * np.sin(th), color=MERAH, lw=2, zorder=4)
    ax.plot([0.3, 1.6], [9.4, 8.45], color=MERAH, lw=3)
    ax.plot([0.3, 1.6], [7.0, 7.95], color=MERAH, lw=3)
    # tubulus proksimal (2), berkelok
    xs = np.linspace(2.85, 5.2, 200)
    yp = 8.2 + 0.45 * np.sin((xs - 2.85) * 4.2)
    ax.plot(xs, yp, color=tub, lw=lw, solid_capstyle="round")
    # turun ke lengkung Henle (3)
    ax.plot([5.2, 5.2], [yp[-1], 1.6], color=tub, lw=lw)
    th2 = np.linspace(np.pi, 2 * np.pi, 40)
    ax.plot(5.75 + 0.55 * np.cos(th2), 1.6 + 0.55 * np.sin(th2), color=tub, lw=lw)
    ax.plot([6.3, 6.3], [1.6, 6.6], color=tub, lw=lw)
    # tubulus distal (4)
    xs2 = np.linspace(6.3, 7.8, 150)
    yd = 6.6 + 0.35 * np.sin((xs2 - 6.3) * 4.5)
    ax.plot(xs2, yd, color=tub, lw=lw, solid_capstyle="round")
    # saluran pengumpul (5)
    ax.plot([7.8, 8.6], [yd[-1], 7.0], color=tub, lw=lw)
    ax.plot([8.6, 8.6], [9.6, 0.6], color="#c9822a", lw=lw + 3)
    lab = [("1", 2.0, 9.4), ("2", 4.0, 9.15), ("3", 4.6, 1.4), ("4", 7.05, 7.35), ("5", 9.3, 4.0)]
    for k, x, y in lab:
        ax.add_patch(Circle((x, y), 0.32, fc=NAVY, ec="white", lw=1.5, zorder=6))
        ax.text(x, y, k, ha="center", va="center", color="white", fontsize=12, fontweight="bold", zorder=7)
    simpan(fig, "15d-08")


# ---------- 15d-13: glukosa difiltrasi, direabsorpsi, diekskresi ----------
def g15d_13():
    P = np.linspace(0, 600, 300)  # mg/dL
    lfg = 1.25  # dL/menit
    f = lfg * P
    tm = 375
    r = np.minimum(f, tm)
    e = f - r
    fig, ax = plt.subplots(figsize=(5.6, 3.7))
    ax.plot(P, f, color=NAVY, lw=2.2)
    ax.plot(P, r, color=BIRU, lw=2.4, ls="--")
    ax.plot(P, e, color=MERAH, lw=2.4, ls=":")
    ax.text(560, lfg * 560 + 25, "I", fontsize=13, fontweight="bold", color=NAVY, ha="center")
    ax.text(560, tm + 22, "II", fontsize=13, fontweight="bold", color=BIRU, ha="center")
    ax.text(430, lfg * 430 - tm + 40, "III", fontsize=13, fontweight="bold", color=MERAH, ha="right")
    ax.set_xlabel("Kadar glukosa plasma (mg/dL)")
    ax.set_ylabel("Laju glukosa (mg/menit)")
    ax.set_xlim(0, 600); ax.set_ylim(0, 800)
    ax.set_xticks(range(0, 601, 100)); ax.set_yticks(range(0, 801, 125))
    ax.set_yticklabels([f"{v}" for v in range(0, 801, 125)])
    ax.grid(True); ax.set_axisbelow(True)
    simpan(fig, "15d-13")


# ---------- 15e-08: potensial aksi ----------
def g15e_08():
    tk = [0, 0.8, 1.0, 1.15, 1.45, 1.75, 2.05, 2.4, 3.2, 4.5, 5.0]
    vk = [-70, -70, -55, 0, 30, 0, -70, -80, -74, -70, -70]
    from scipy.interpolate import PchipInterpolator as Pc
    t = np.linspace(0, 5, 600)
    v = Pc(tk, vk)(t)
    fig, ax = plt.subplots(figsize=(5.4, 3.5))
    ax.axhline(-55, color=ABU, ls="--", lw=1)
    ax.text(4.95, -52, "ambang", ha="right", fontsize=10, color=ABU)
    ax.axhline(0, color=GARIS, lw=1)
    ax.plot(t, v, color=NAVY, lw=2.2)
    lab = [("1", 1.05, 5, (-16, 0)), ("2", 1.95, -30, (8, 0)), ("3", 2.55, -79, (0, -16)), ("4", 4.0, -70, (0, -15))]
    for k, x, y, o in lab:
        ax.annotate(k, (x, y), textcoords="offset points", xytext=o, ha="center", va="center", fontsize=12,
                    fontweight="bold", color="white",
                    bbox=dict(boxstyle="circle,pad=0.25", fc=MERAH, ec="none"))
    ax.set_xlabel("Waktu (milidetik)")
    ax.set_ylabel("Potensial membran (mV)")
    ax.set_ylim(-95, 45); ax.set_xlim(0, 5)
    ax.set_yticks([-90, -70, -55, -30, 0, 30])
    simpan(fig, "15e-08")


# ---------- 15e-13: glukosa dan insulin setelah minum larutan glukosa ----------
def g15e_13():
    t = np.array([0, 30, 60, 90, 120, 150, 180])
    gl = {"P": [90, 140, 125, 105, 92, 88, 88], "Q": [130, 210, 255, 250, 235, 215, 200],
          "R": [120, 185, 220, 215, 200, 185, 170]}
    ins = {"P": [8, 55, 45, 28, 15, 10, 8], "Q": [2, 3, 3, 3, 2, 2, 2], "R": [25, 90, 120, 115, 100, 85, 70]}
    gaya = {"P": (TOSCA, "-", "o"), "Q": (MERAH, "--", "s"), "R": (UNGU, ":", "^")}
    fig, (a1, a2) = plt.subplots(1, 2, figsize=(6.0, 3.2))
    for k in "PQR":
        w, ls, m = gaya[k]
        a1.plot(t, gl[k], color=w, ls=ls, marker=m, ms=5, lw=2, label=f"Orang {k}")
        a2.plot(t, ins[k], color=w, ls=ls, marker=m, ms=5, lw=2, label=f"Orang {k}")
    a1.set_ylabel("Glukosa darah (mg/dL)"); a2.set_ylabel("Insulin darah (µU/mL)")
    for a in (a1, a2):
        a.set_xlabel("Waktu (menit)")
        a.set_xticks([0, 60, 120, 180])
    a1.set_ylim(0, 280); a2.set_ylim(0, 140)
    h, l = a1.get_legend_handles_labels()
    fig.tight_layout(w_pad=1.5, rect=(0, 0.08, 1, 1))
    fig.legend(h, l, loc="lower center", ncol=3, fontsize=10.5, frameon=False, bbox_to_anchor=(0.5, -0.01))
    simpan(fig, "15e-13")


# ---------- 15f-08: sarkomer saat relaksasi ----------
def g15f_08():
    fig, ax = plt.subplots(figsize=(6.0, 3.0))
    ax.set_xlim(-0.25, 2.65); ax.set_ylim(-1.15, 1.25); ax.axis("off")
    L = 2.4
    # garis Z
    for x in (0, L):
        ax.plot([x, x], [-0.75, 0.75], color=NAVY, lw=4)
        ax.text(x, 0.85, "Z", ha="center", fontsize=12, fontweight="bold", color=NAVY)
    # aktin (tipis) 1,0 um dari tiap Z
    for y in (-0.55, -0.2, 0.2, 0.55):
        ax.plot([0, 1.0], [y, y], color=TOSCA, lw=2.5)
        ax.plot([L - 1.0, L], [y, y], color=TOSCA, lw=2.5)
    # miosin (tebal) 1,6 um di tengah
    for y in (-0.375, 0.0, 0.375):
        ax.plot([L / 2 - 0.8, L / 2 + 0.8], [y, y], color=MERAH, lw=7, solid_capstyle="butt")

    def ukur(x1, x2, y, teks):
        ax.annotate("", (x1, y), (x2, y), arrowprops=dict(arrowstyle="<->", color=ABU, lw=1.2, shrinkA=0, shrinkB=0))
        ax.text((x1 + x2) / 2, y - 0.14, teks, ha="center", va="top", fontsize=10.5, color=NAVY)

    ukur(0, L, -0.85, "sarkomer 2,4 µm")
    ukur(L / 2 - 0.8, L / 2 + 0.8, 1.05, "")
    ax.text(L / 2, 1.1, "miosin 1,6 µm", ha="center", va="bottom", fontsize=10.5, color=NAVY)
    ax.annotate("", (0, -0.65), (1.0, -0.65), arrowprops=dict(arrowstyle="<->", color=TOSCA, lw=1.2, shrinkA=0, shrinkB=0))
    ax.text(0.5, -0.66, "aktin 1,0 µm", ha="center", va="top", fontsize=10, color=TOSCA)
    simpan(fig, "15f-08")


# ---------- 15f-13: tuas lengan bawah ----------
def g15f_13():
    fig, ax = plt.subplots(figsize=(6.0, 3.0))
    ax.set_xlim(-9, 36); ax.set_ylim(-9, 14); ax.axis("off")
    # lengan bawah (batang)
    ax.add_patch(FancyBboxPatch((0, -0.9), 31, 1.8, boxstyle="round,pad=0.2,rounding_size=0.9", fc="#f1e4cf", ec=NAVY, lw=1.5))
    # lengan atas (tegak)
    ax.add_patch(FancyBboxPatch((-1.3, 0), 2.6, 13, boxstyle="round,pad=0.2,rounding_size=1", fc="#f1e4cf", ec=NAVY, lw=1.5))
    # sendi siku (titik tumpu)
    ax.add_patch(Circle((0, 0), 1.1, fc=KUNING, ec=NAVY, lw=1.5, zorder=4))
    ax.text(-1.8, -1.6, "siku\n(titik tumpu)", ha="right", va="top", fontsize=10, color=NAVY)
    # biseps: dari bahu ke 4 cm
    ax.add_patch(FancyArrowPatch((4, 1.1), (4, 11), arrowstyle="-|>", mutation_scale=16, color=MERAH, lw=2.5))
    ax.text(4.8, 8.0, "gaya otot\nbiseps", fontsize=10.5, color=MERAH, va="center")
    # beban
    ax.add_patch(Rectangle((28.5, -6.8), 5, 4.6, fc=ABU, ec=NAVY))
    ax.text(31, -4.5, "5 kg", ha="center", va="center", fontsize=11, color="white", fontweight="bold")
    ax.plot([31, 31], [-2.2, -0.9], color=NAVY, lw=1.5)
    # ukuran
    ax.annotate("", (0, -2.0), (4, -2.0), arrowprops=dict(arrowstyle="<->", color=NAVY, lw=1, shrinkA=0, shrinkB=0))
    ax.plot([4, 4], [-2.6, -1.1], color=GARIS, lw=1, ls="--")
    ax.text(2, -2.4, "4 cm", ha="center", va="top", fontsize=10.5, color=NAVY)
    ax.annotate("", (0, -8.2), (31, -8.2), arrowprops=dict(arrowstyle="<->", color=NAVY, lw=1))
    ax.text(15.5, -7.8, "30 cm", ha="center", va="bottom", fontsize=10.5, color=NAVY)
    ax.plot([0, 0], [-8.6, -1.2], color=GARIS, lw=1, ls="--")
    ax.plot([31, 31], [-8.6, -6.9], color=GARIS, lw=1, ls="--")
    simpan(fig, "15f-13")


if __name__ == "__main__":
    g14b_08(); g14b_13()
    g15a_08(); g15a_14()
    g15b_08(); print("15b-13 titik:", g15b_13())
    g15c_08(); print("15c-13:", g15c_13())
    g15d_08(); g15d_13()
    g15e_08(); g15e_13()
    g15f_08(); g15f_13()
    print("selesai")
