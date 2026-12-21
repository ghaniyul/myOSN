# -*- coding: utf-8 -*-
"""Gaya bersama untuk semua gambar soal. Pakai: from gaya_gambar import *"""
import os
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib import font_manager

for f in ("calibri.ttf", "calibrib.ttf", "calibrii.ttf"):
    font_manager.fontManager.addfont(os.path.join(r"C:\Windows\Fonts", f))
plt.rcParams.update({
    "font.family": "Calibri", "font.size": 12, "axes.titlesize": 13, "axes.labelsize": 12,
    "axes.edgecolor": "#3b4252", "axes.linewidth": 1.0, "axes.spines.top": False, "axes.spines.right": False,
    "axes.grid": False, "grid.color": "#d5dae1", "grid.linewidth": 0.7,
    "figure.facecolor": "white", "savefig.facecolor": "white", "mathtext.fontset": "custom",
    "mathtext.rm": "Calibri", "mathtext.it": "Calibri:italic", "mathtext.bf": "Calibri:bold",
    "axes.unicode_minus": True,
})

# Palet: sama dengan PDF
NAVY = "#0b1f3a"; KUNING = "#f4c542"; ABU = "#5b6472"; GARIS = "#d5dae1"
BIRU = "#3a7bd5"; TOSCA = "#2a9d8f"; MERAH = "#e76f51"; HIJAU = "#6a994e"; UNGU = "#8e6ccf"; OREN = "#f4a261"
AIR = "#cfe8fb"; LATAR = "#f4f6f9"
WARNA = [BIRU, MERAH, TOSCA, KUNING, UNGU, HIJAU, OREN, NAVY]

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public", "soal", "gambar")
os.makedirs(OUT, exist_ok=True)


def simpan(fig, nama):
    """Simpan ke soal/gambar/<nama>.png (200 dpi) dan tutup figure. Kembalikan nama file."""
    p = os.path.join(OUT, f"{nama}.png")
    fig.savefig(p, dpi=200, bbox_inches="tight", pad_inches=0.08)
    plt.close(fig)
    return f"{nama}.png"
