# -*- coding: utf-8 -*-
"""Helper g6: opsi ditulis dengan jawaban benar di posisi 0, lalu diputar ke posisi kunci."""
import json, os

ROOT = r"C:/Users/user/Documents/myOSN"
POLA = [[2, 0, 3, 1, 1, 3, 0, 2, 2, 1, 3, 0, 1, 0, 3],
        [1, 3, 0, 2, 0, 2, 3, 1, 3, 0, 2, 1, 0, 3, 2],
        [3, 1, 2, 0, 2, 0, 1, 3, 0, 3, 1, 2, 3, 2, 1],
        [0, 2, 1, 3, 3, 1, 2, 0, 1, 2, 0, 3, 2, 1, 0]]


def bangun(cid, judul, soal, pola_ke=0, gambar=None):
    gambar = gambar or {}
    pola = POLA[pola_ke % 4]
    assert len(soal) == 15, len(soal)
    out = []
    for i, (teks, opsi, bahas) in enumerate(soal):
        assert len(opsi) == 4
        k = pola[i]
        o = opsi[1:k + 1] + [opsi[0]] + opsi[k + 1:]
        assert o[k] == opsi[0]
        n = i + 1
        q = {"id": f"{cid}-{n:02d}", "level": "OSK" if n <= 6 else ("OSP" if n <= 12 else "OSN"),
             "teks": teks, "opsi": o, "kunci": k, "pembahasan": bahas}
        if n in gambar:
            q["gambar"] = {"file": f"{cid}-{n:02d}.png", "alt": gambar[n]}
        out.append(q)
    with open(os.path.join(ROOT, "src", "data", "soal", f"{cid}.json"), "w", encoding="utf-8") as f:
        json.dump({"id": cid, "judul": judul, "soal": out}, f, ensure_ascii=False, indent=1)
    print("tulis", cid)
