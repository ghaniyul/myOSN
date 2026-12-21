# -*- coding: utf-8 -*-
"""Gambar soal course 11a-11g (Keanekaragaman Hayati, Klasifikasi, Virus, Bakteri, Protista, Jamur, Plantae).
Jalankan: python scripts/gambar/g5.py"""
import sys
sys.path.insert(0, r"C:/Users/user/Documents/myOSN/scripts")
from gaya_gambar import *  # noqa
import numpy as np
from matplotlib.patches import Circle, FancyBboxPatch, Rectangle, Ellipse, FancyArrowPatch
from matplotlib.ticker import FuncFormatter

rng = np.random.default_rng(7)


def koma(x, _=None):
    s = f"{x:g}"
    return s.replace(".", ",")


# ---------------- 11a ----------------
def g11a_08():
    fig, axs = plt.subplots(1, 2, figsize=(6, 2.9), sharey=True)
    data = {"Komunitas X": [25, 25, 25, 25], "Komunitas Y": [85, 5, 5, 5]}
    sp = ["Spesies 1", "Spesies 2", "Spesies 3", "Spesies 4"]
    for ax, (nama, v), w in zip(axs, data.items(), [BIRU, MERAH]):
        b = ax.bar(sp, v, color=w, width=0.6)
        for r, n in zip(b, v):
            ax.text(r.get_x() + r.get_width() / 2, n + 2, str(n), ha="center", fontsize=11)
        ax.set_title(nama)
        ax.set_ylim(0, 100)
        ax.tick_params(axis="x", labelsize=10)
    axs[0].set_ylabel("Jumlah individu")
    fig.tight_layout()
    simpan(fig, "11a-08")


def g11a_14():
    fig, ax = plt.subplots(figsize=(5.6, 2.4))
    pulau = ["Pulau Z", "Pulau X", "Pulau Y"]
    asia = np.array([15, 90, 55])
    aus = 100 - asia
    y = np.arange(len(pulau))
    ax.barh(y, asia, color=BIRU, label="Spesies asal Asia")
    ax.barh(y, aus, left=asia, color=OREN, label="Spesies asal Australia")
    for i in range(len(pulau)):
        ax.text(asia[i] / 2, y[i], f"{asia[i]}%", ha="center", va="center", color="white", fontsize=11)
        ax.text(asia[i] + aus[i] / 2, y[i], f"{aus[i]}%", ha="center", va="center", color=NAVY, fontsize=11)
    ax.set_yticks(y)
    ax.set_yticklabels(pulau)
    ax.set_xlim(0, 100)
    ax.set_xlabel("Persentase spesies mamalia darat (%)")
    ax.invert_yaxis()
    ax.legend(loc="upper center", bbox_to_anchor=(0.5, -0.32), ncol=2, frameon=False, fontsize=10)
    fig.tight_layout()
    simpan(fig, "11a-14")


# ---------------- 11b ----------------
def g11b_07():
    baris = [
        ("1a.", "Memiliki tulang belakang", "2"),
        ("1b.", "Tidak memiliki tulang belakang", "6"),
        ("2a.", "Tubuh berambut dan menyusui anaknya", "Kelompok P"),
        ("2b.", "Tubuh tidak berambut", "3"),
        ("3a.", "Tubuh ditutupi bulu", "Kelompok Q"),
        ("3b.", "Tubuh tidak ditutupi bulu", "4"),
        ("4a.", "Bernapas dengan insang seumur hidup", "Kelompok R"),
        ("4b.", "Bernapas dengan paru-paru saat dewasa", "5"),
        ("5a.", "Kulit kering dan bersisik zat tanduk", "Kelompok S"),
        ("5b.", "Kulit lembap tanpa sisik", "Kelompok T"),
        ("6a.", "Kaki beruas-ruas, rangka luar dari kitin", "Kelompok U"),
        ("6b.", "Tubuh lunak, tidak berkaki beruas", "Kelompok V"),
    ]
    fig, ax = plt.subplots(figsize=(6, 4.2))
    ax.axis("off")
    ax.set_xlim(0, 10)
    ax.set_ylim(0, len(baris) + 1.2)
    ax.text(0.1, len(baris) + 0.6, "Kunci determinasi hewan", fontsize=13, fontweight="bold", color=NAVY)
    for i, (no, ciri, hasil) in enumerate(baris):
        yy = len(baris) - i - 0.2
        if (i // 2) % 2 == 0 and i % 2 == 0:
            ax.add_patch(Rectangle((0, yy - 1.5), 10, 2.0, color=LATAR, lw=0, zorder=0))
        ax.text(0.15, yy, no, fontsize=11.5, fontweight="bold", color=NAVY, va="center")
        ax.text(0.85, yy, ciri, fontsize=11.5, va="center")
        teks_hasil = f"ke {hasil}" if hasil.isdigit() else hasil
        ax.text(9.85, yy, teks_hasil, fontsize=11.5, va="center", ha="right",
                color=(ABU if hasil.isdigit() else MERAH), fontweight=("normal" if hasil.isdigit() else "bold"))
        ax.plot([7.0, 8.0], [yy, yy], ls=":", color=GARIS, lw=1.2)
    simpan(fig, "11b-07")


def kladogram_v(ax, taksa, ciri, lebar=1.6):
    """Kladogram bentuk V. taksa[0] cabang paling awal. ciri: list (k, teks) dengan k=1..n-1:
    ciri muncul di batang utama tepat sebelum taksa[k] memisah (dimiliki taksa[k:])."""
    n = len(taksa)
    tips = [(i * lebar, n) for i in range(n)]
    # simpul ke-k (k=1..n-1) = pertemuan taksa[k-1] dengan klade taksa[k:]
    # posisi simpul di garis dari akar (0,0) ke ujung terakhir
    xe, ye = tips[-1]
    node = {}
    # cara sederhana: batang utama dari akar R ke ujung terakhir; cabang taksa[i] menyambung tegak lurus.
    R = (0.0, 0.0)
    ax.plot([R[0], xe], [R[1], ye], color=NAVY, lw=2.2)
    m = ye / xe
    for i in range(n - 1):
        tx, ty = tips[i]
        # titik pada batang utama yang menghasilkan cabang ke kiri-atas bersudut 45 derajat sumbu
        # cabang berarah (-1, 1): titik (x, m x) dengan tx = x - s, ty = m x + s
        # => s = ty - m x, tx = x - ty + m x  => x = (tx + ty)/(1+m)
        x = (tx + ty) / (1 + m)
        y = m * x
        ax.plot([x, tx], [y, ty], color=NAVY, lw=2.2)
        node[i + 1] = (x, y)
    for i, t in enumerate(taksa):
        tx, ty = tips[i]
        ax.text(tx, ty + 0.12, t, ha="center", va="bottom", fontsize=11.5, fontweight="bold", color=NAVY)
    for k, teks in ciri:
        # ciri ditaruh di batang utama antara simpul k dan simpul k+1 (atau ujung)
        x1, y1 = node[k]
        x2, y2 = node.get(k + 1, (xe, ye))
        cx, cy = x1 + (x2 - x1) * 0.45, y1 + (y2 - y1) * 0.45
        ax.plot([cx - 0.12, cx + 0.12], [cy + 0.14, cy - 0.14], color=MERAH, lw=3)
        ax.text(cx + 0.22, cy - 0.1, teks, fontsize=10.5, color=MERAH, ha="left", va="top")
    ax.set_xlim(-0.8, xe + 1.2)
    ax.set_ylim(-0.4, n + 0.8)
    ax.axis("off")


def g11b_08():
    fig, ax = plt.subplots(figsize=(6, 4))
    kladogram_v(ax, ["cacing\ntanah", "ikan mas", "katak", "kadal", "kucing"],
                [(1, "tulang belakang"), (2, "empat anggota gerak"), (3, "embrio beramnion"),
                 (4, "rambut dan\nkelenjar susu")])
    simpan(fig, "11b-08")


def g11b_14():
    fig, ax = plt.subplots(figsize=(6, 4))
    kladogram_v(ax, ["hiu", "ikan tuna", "katak", "sapi", "paus"],
                [(1, "rangka dari\ntulang keras"), (2, "anggota gerak\nberjari (tulang jari)"),
                 (3, "kelenjar susu"), ])
    simpan(fig, "11b-14")


# ---------------- 11c ----------------
def cawan(ax, cx, cy, r, n, rng_, label_atas, label_bawah, padat=False):
    ax.add_patch(Circle((cx, cy), r, facecolor="#f3e3b5", edgecolor=ABU, lw=2))
    ax.add_patch(Circle((cx, cy), r * 0.97, facecolor="none", edgecolor="#c9b27a", lw=0.8))
    if padat:
        k = 1400
        ang = rng_.uniform(0, 2 * np.pi, k)
        rad = r * 0.9 * np.sqrt(rng_.uniform(0, 1, k))
        ax.scatter(cx + rad * np.cos(ang), cy + rad * np.sin(ang), s=9, color="white", edgecolors="#d9cfa9", lw=0.3, zorder=3)
    else:
        ang = rng_.uniform(0, 2 * np.pi, n)
        rad = r * 0.88 * np.sqrt(rng_.uniform(0, 1, n))
        ax.scatter(cx + rad * np.cos(ang), cy + rad * np.sin(ang), s=14, color="white", edgecolors="#bfb28a", lw=0.4, zorder=3)
    ax.text(cx, cy + r + 0.18, label_atas, ha="center", va="bottom", fontsize=11, color=NAVY, fontweight="bold")
    ax.text(cx, cy - r - 0.18, label_bawah, ha="center", va="top", fontsize=11, color=NAVY)


def g11c_08():
    fig, ax = plt.subplots(figsize=(6, 2.9))
    ax.set_aspect("equal")
    ax.axis("off")
    r = 1.0
    cawan(ax, 0, 0, r, 0, rng, "Pengenceran 10⁻⁵", "terlalu banyak\nuntuk dihitung", padat=True)
    cawan(ax, 2.7, 0, r, 120, rng, "Pengenceran 10⁻⁶", "120 plak")
    cawan(ax, 5.4, 0, r, 12, rng, "Pengenceran 10⁻⁷", "12 plak")
    ax.set_xlim(-1.3, 6.7)
    ax.set_ylim(-1.9, 1.6)
    ax.text(2.7, -2.25, "Volume yang dituang ke setiap cawan: 0,1 mL", ha="center", fontsize=10.5, color=ABU)
    ax.set_ylim(-2.45, 1.6)
    simpan(fig, "11c-08")


def g11c_09():
    t = np.linspace(0, 60, 600)

    def puncak(t, t0, tinggi, naik, turun):
        y = np.zeros_like(t)
        m = t >= t0
        dt = t[m] - t0
        y[m] = tinggi * (1 - np.exp(-dt / naik)) ** 3 * np.exp(-dt / turun)
        return y

    y = puncak(t, 3, 14, 3.0, 9.0) + puncak(t, 36, 120, 1.0, 14.0)
    fig, ax = plt.subplots(figsize=(5.6, 3.2))
    ax.plot(t, y, color=BIRU, lw=2.4)
    for x0, teks, xt, ha in [(0, "Vaksinasi\n(hari ke-0)", 0.8, "left"), (35, "Terpapar virus asli\n(hari ke-35)", 34.2, "right")]:
        ax.axvline(x0, color=ABU, ls="--", lw=1)
        ax.text(xt, 88, teks, fontsize=10.5, color=NAVY, va="top", ha=ha)
    ax.set_xlim(-1, 60)
    ax.set_ylim(0, 95)
    ax.set_xlabel("Waktu (hari)")
    ax.set_ylabel("Kadar antibodi\n(satuan relatif)")
    fig.tight_layout()
    simpan(fig, "11c-09")


def g11c_14():
    t = np.array([0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50])
    logv = np.array([5, 5, 5, 5, 5, 5.9, 6.7, 7, 7, 7, 7])
    fig, ax = plt.subplots(figsize=(5.4, 3.2))
    ax.plot(t, 10 ** logv, color=MERAH, lw=2.3, marker="o", ms=5)
    ax.set_yscale("log")
    ax.set_ylim(1e4, 1e8)
    ax.set_xlim(0, 50)
    ax.set_xticks(range(0, 51, 5))
    ax.grid(True, which="major", axis="both")
    ax.set_xlabel("Waktu setelah infeksi (menit)")
    ax.set_ylabel("Jumlah plak (PFU/mL)")
    fig.tight_layout()
    simpan(fig, "11c-14")


# ---------------- 11d ----------------
def g11d_07():
    t = np.linspace(0, 24, 500)
    logN = np.piecewise(
        t, [t < 3, (t >= 3) & (t < 9), (t >= 9) & (t < 16), t >= 16],
        [lambda x: 4 + 0.03 * x, lambda x: 4.09 + (x - 3) * 0.5,
         lambda x: 7.09 + 0.08 * (1 - np.exp(-(x - 9))), lambda x: 7.17 - (x - 16) * 0.25])
    fig, ax = plt.subplots(figsize=(5.6, 3.2))
    ax.plot(t, 10 ** logN, color=NAVY, lw=2.4)
    ax.set_yscale("log")
    ax.set_ylim(1e3, 1e8)
    batas = [0, 3, 9, 16, 24]
    warna = [LATAR, "#e3eefb", LATAR, "#e3eefb"]
    for i, lab in enumerate(["I", "II", "III", "IV"]):
        ax.axvspan(batas[i], batas[i + 1], color=warna[i], zorder=0)
        ax.text((batas[i] + batas[i + 1]) / 2, 4e7 * 1.6, lab, ha="center", fontsize=13, fontweight="bold", color=MERAH)
    ax.set_xlim(0, 24)
    ax.set_xlabel("Waktu (jam)")
    ax.set_ylabel("Jumlah sel per mL\n(skala logaritma)")
    fig.tight_layout()
    simpan(fig, "11d-07")


def g11d_08():
    fig, ax = plt.subplots(figsize=(5.6, 3.6))
    ax.set_aspect("equal")
    ax.axis("off")
    w, h = 1.0, 4.0
    pola = {
        1: lambda: np.column_stack([rng.uniform(0.12, 0.88, 70), rng.uniform(3.55, 3.95, 70)]),
        2: lambda: np.column_stack([rng.uniform(0.12, 0.88, 70), rng.uniform(0.25, 1.1, 70)]),
        3: lambda: np.column_stack([rng.uniform(0.12, 0.88, 120), 4.0 - rng.exponential(0.8, 120).clip(0.05, 3.7)]),
        4: lambda: np.column_stack([rng.uniform(0.12, 0.88, 80), rng.uniform(0.25, 3.95, 80)]),
    }
    for i in range(1, 5):
        x0 = (i - 1) * 1.7
        tb = FancyBboxPatch((x0, 0), w, h + 0.3, boxstyle="round,pad=0,rounding_size=0.45",
                            facecolor="none", edgecolor=ABU, lw=1.8, zorder=4)
        ax.add_patch(tb)
        r1 = Rectangle((x0, 0), w, h, facecolor="#fdf7e3", edgecolor="none")
        r2 = Rectangle((x0, h - 0.6), w, 0.6, facecolor="#f7c6d4", edgecolor="none")
        for rr in (r1, r2):
            ax.add_patch(rr)
            rr.set_clip_path(tb)
        p = pola[i]()
        ax.scatter(x0 + p[:, 0] * w, p[:, 1], s=7, color=NAVY, zorder=3)
        ax.text(x0 + w / 2, -0.35, f"Tabung {i}", ha="center", va="top", fontsize=11, color=NAVY, fontweight="bold")
    ax.add_patch(Rectangle((7.0, 3.5), 0.35, 0.3, facecolor="#f7c6d4", edgecolor=ABU, lw=0.6))
    ax.text(7.45, 3.65, "bagian beroksigen", fontsize=10, va="center")
    ax.scatter([7.17], [2.9], s=10, color=NAVY)
    ax.text(7.45, 2.9, "koloni bakteri", fontsize=10, va="center")
    ax.set_xlim(-0.2, 9.4)
    ax.set_ylim(-0.9, 4.5)
    simpan(fig, "11d-08")


def g11d_14():
    fig, ax = plt.subplots(figsize=(5.6, 3.1))
    mikroba = ["Staphylococcus\naureus", "Escherichia\ncoli", "Mikroba Z"]
    pen = [26, 0, 0]
    stp = [19, 17, 0]
    x = np.arange(3)
    b1 = ax.bar(x - 0.18, pen, 0.34, color=BIRU, label="Penisilin")
    b2 = ax.bar(x + 0.18, stp, 0.34, color=TOSCA, label="Streptomisin")
    for bars in (b1, b2):
        for r in bars:
            ax.text(r.get_x() + r.get_width() / 2, r.get_height() + 0.6, f"{int(r.get_height())}", ha="center", fontsize=11)
    ax.set_xticks(x)
    ax.set_xticklabels(mikroba, fontsize=11)
    ax.set_ylabel("Diameter zona\nhambat (mm)")
    ax.set_ylim(0, 32)
    ax.legend(frameon=False, fontsize=10.5, loc="upper right")
    fig.tight_layout()
    simpan(fig, "11d-14")


# ---------------- 11e ----------------
def g11e_07():
    t = np.linspace(0, 9, 1000)
    suhu = 36.9 + np.zeros_like(t)
    for p in [1, 4, 7]:
        suhu += 3.2 * np.exp(-((t - p) / 0.13) ** 2)
    fig, ax = plt.subplots(figsize=(5.8, 2.9))
    ax.plot(t, suhu, color=MERAH, lw=2.2)
    ax.set_xlim(0, 9)
    ax.set_xticks(range(0, 10))
    ax.set_ylim(36, 41)
    ax.yaxis.set_major_formatter(FuncFormatter(koma))
    ax.grid(True, axis="x")
    ax.set_xlabel("Waktu sejak pengamatan dimulai (hari)")
    ax.set_ylabel("Suhu tubuh (°C)")
    fig.tight_layout()
    simpan(fig, "11e-07")


def g11e_08():
    garam = [0, 0.25, 0.5, 0.75, 1.0]
    denyut = [12, 9.5, 6.5, 3.5, 1.5]
    fig, ax = plt.subplots(figsize=(5.2, 3.1))
    ax.plot(garam, denyut, color=TOSCA, lw=2.3, marker="o", ms=6)
    ax.set_xticks(garam)
    ax.xaxis.set_major_formatter(FuncFormatter(koma))
    ax.set_xlabel("Kadar NaCl dalam air (%)")
    ax.set_ylabel("Denyut vakuola kontraktil\n(kali per menit)")
    ax.set_ylim(0, 14)
    ax.set_yticks(range(0, 15, 2))
    ax.grid(True, axis="y")
    fig.tight_layout()
    simpan(fig, "11e-08")


# ---------------- 11f ----------------
def g11f_07():
    t = np.linspace(0, 60, 300)
    fig, ax = plt.subplots(figsize=(5.4, 3.2))
    kurva = [(35, 1.0, MERAH, "35 °C"), (10, 0.18, BIRU, "10 °C"), (60, 0.015, ABU, "60 °C")]
    for _, k, w, lab in kurva:
        v = 95 * k * (1 - np.exp(-np.clip(t - 5, 0, None) / 30)) / (1 - np.exp(-55 / 30))
        ax.plot(t, v, color=w, lw=2.3)
        ax.text(61, v[-1], lab, color=w, fontsize=11, va="center")
    ax.set_xlim(0, 60)
    ax.set_ylim(0, 110)
    ax.set_xlabel("Waktu (menit)")
    ax.set_ylabel("Volume gas di balon (mL)")
    ax.grid(True, axis="y")
    fig.tight_layout()
    simpan(fig, "11f-07")


def g11f_14():
    gula = ["0", "5", "10", "20", "50"]
    co2 = [2, 30, 45, 48, 20]
    fig, ax = plt.subplots(figsize=(5.2, 3.1))
    b = ax.bar(gula, co2, color=OREN, width=0.6)
    for r, v in zip(b, co2):
        ax.text(r.get_x() + r.get_width() / 2, v + 1, str(v), ha="center", fontsize=11)
    ax.set_xlabel("Massa gula dalam 200 mL air (g)")
    ax.set_ylabel("Volume CO₂ setelah\n60 menit (mL)")
    ax.set_ylim(0, 58)
    fig.tight_layout()
    simpan(fig, "11f-14")


# ---------------- 11g ----------------
def g11g_07():
    fig, ax = plt.subplots(figsize=(5.8, 4.8))
    ax.set_aspect("equal")
    ax.axis("off")
    tahap = ["Tumbuhan paku\ndewasa", "Spora", "Protalium", "Sperma dan\nsel telur", "Zigot"]
    proses = ["P", "Q", "R", "S", "T"]
    n = len(tahap)
    R = 2.3
    pos, kotak = [], []
    for i in range(n):
        a_ = np.pi / 2 - 2 * np.pi * i / n
        pos.append((R * np.cos(a_), R * np.sin(a_)))
    for (x, y), t in zip(pos, tahap):
        k = FancyBboxPatch((x - 0.95, y - 0.4), 1.9, 0.8, boxstyle="round,pad=0.02,rounding_size=0.15",
                           facecolor=LATAR, edgecolor=NAVY, lw=1.5)
        ax.add_patch(k)
        kotak.append(k)
        ax.text(x, y, t, ha="center", va="center", fontsize=11, color=NAVY)
    for i in range(n):
        j = (i + 1) % n
        ar = FancyArrowPatch(pos[i], pos[j], patchA=kotak[i], patchB=kotak[j], shrinkA=4, shrinkB=4,
                             connectionstyle="arc3,rad=-0.3", arrowstyle="-|>", mutation_scale=16, color=TOSCA, lw=2)
        ax.add_patch(ar)
        am = np.pi / 2 - 2 * np.pi * (i + 0.5) / n
        cx, cy = (R + 0.75) * np.cos(am), (R + 0.75) * np.sin(am)
        ax.add_patch(Circle((cx, cy), 0.24, facecolor=KUNING, edgecolor=NAVY, lw=1))
        ax.text(cx, cy, proses[i], ha="center", va="center", fontsize=12, fontweight="bold", color=NAVY)
    ax.set_xlim(-3.6, 3.6)
    ax.set_ylim(-3.3, 3.2)
    simpan(fig, "11g-07")


def berkas(ax, x, y, s, sudut):
    """Satu berkas pengangkut: floem (hijau muda) di luar, xilem (merah tua) di dalam, mengarah ke pusat."""
    ax.add_patch(Ellipse((x, y), s * 1.3, s, angle=np.degrees(sudut), facecolor="#b7d7a8", edgecolor=HIJAU, lw=0.8))
    dx, dy = -np.cos(sudut) * s * 0.22, -np.sin(sudut) * s * 0.22
    ax.add_patch(Circle((x + dx, y + dy), s * 0.28, facecolor="#b5523b", edgecolor="none"))


def g11g_11():
    fig, axs = plt.subplots(1, 2, figsize=(6, 3.1))
    for ax in axs:
        ax.set_aspect("equal")
        ax.axis("off")
        ax.add_patch(Circle((0, 0), 1.0, facecolor="#f4f1e4", edgecolor=HIJAU, lw=2.2))
        ax.set_xlim(-1.15, 1.15)
        ax.set_ylim(-1.35, 1.15)
    # X: tersebar
    r2 = np.random.default_rng(3)
    pts = []
    coba = 0
    while len(pts) < 20 and coba < 20000:
        coba += 1
        p = r2.uniform(-0.85, 0.85, 2)
        if np.hypot(*p) < 0.86 and all(np.hypot(*(p - q)) > 0.25 for q in pts):
            pts.append(p)
    for p in pts:
        a = np.arctan2(p[1], p[0])
        berkas(axs[0], p[0], p[1], 0.13, a)
    axs[0].text(0, -1.2, "Batang X", ha="center", fontsize=12, fontweight="bold", color=NAVY)
    # Y: melingkar
    for k in range(14):
        a = 2 * np.pi * k / 14
        berkas(axs[1], 0.66 * np.cos(a), 0.66 * np.sin(a), 0.17, a)
    axs[1].text(0, -1.2, "Batang Y", ha="center", fontsize=12, fontweight="bold", color=NAVY)
    fig.tight_layout()
    simpan(fig, "11g-11")


if __name__ == "__main__":
    for f in [g11a_08, g11a_14, g11b_07, g11b_08, g11b_14, g11c_08, g11c_09, g11c_14,
              g11d_07, g11d_08, g11d_14, g11e_07, g11e_08, g11f_07, g11f_14, g11g_07, g11g_11]:
        f()
        print("ok", f.__name__)
