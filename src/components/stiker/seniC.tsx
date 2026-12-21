import type { ReactElement } from 'react'

/** Seni stiker bab 13 sampai 17, viewBox 0 0 120 120. */

// Gumpalan daun pohon: [cx, cy, r]
const DAUN: [number, number, number][] = [
  [60, 34, 19],
  [41, 45, 16],
  [79, 45, 16],
  [32, 62, 13],
  [88, 62, 13],
  [48, 65, 16],
  [72, 65, 16],
  [60, 52, 18],
]

// Kelopak bunga matahari
const KELOPAK = Array.from({ length: 12 }, (_, i) => i * 30)
// Biji pola spiral (filotaksis)
const BIJI = Array.from({ length: 34 }, (_, n) => {
  const r = 1.7 * Math.sqrt(n + 0.5)
  const a = n * 2.39996
  return [60 + r * Math.cos(a), 38 + r * Math.sin(a)]
})

// Heliks DNA
const DNA_N = 40
const DNA_Y0 = 17
const DNA_Y1 = 103
const DNA_A = 24
const DNA_T = Math.PI * 3
const dnaTitik = (i: number) => {
  const t = (i / DNA_N) * DNA_T
  const y = DNA_Y0 + (i / DNA_N) * (DNA_Y1 - DNA_Y0)
  return { t, y, xa: 60 + DNA_A * Math.sin(t), xb: 60 - DNA_A * Math.sin(t), za: Math.cos(t) }
}
const DNA_SEG = Array.from({ length: DNA_N }, (_, i) => {
  const p = dnaTitik(i)
  const q = dnaTitik(i + 1)
  const zm = (p.za + q.za) / 2
  return {
    i,
    a: `M${p.xa.toFixed(2)} ${p.y.toFixed(2)} L${q.xa.toFixed(2)} ${q.y.toFixed(2)}`,
    b: `M${p.xb.toFixed(2)} ${p.y.toFixed(2)} L${q.xb.toFixed(2)} ${q.y.toFixed(2)}`,
    aDepan: zm >= 0,
  }
})
const BASA: [string, string][] = [
  ['#ff7a1a', '#12b3a3'],
  ['#ffc53d', '#ff5c9d'],
  ['#12b3a3', '#ff7a1a'],
  ['#ff5c9d', '#ffc53d'],
]
const DNA_ANAK = Array.from({ length: 13 }, (_, k) => {
  const f = (k + 0.5) / 13
  const t = f * DNA_T
  const y = DNA_Y0 + f * (DNA_Y1 - DNA_Y0)
  const s = Math.sin(t)
  return { k, y, x1: 60 - DNA_A * Math.abs(s) + 3, x2: 60 + DNA_A * Math.abs(s) - 3, tampil: Math.abs(s) > 0.32, warna: BASA[k % 4] }
}).filter((r) => r.tampil)

export const SENI_C: Record<number, () => ReactElement> = {
  // 13 Ekologi: pohon rindang dengan burung kecil
  13: () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* gundukan rumput */}
      <path d="M20 101 Q26 89 60 88 Q94 89 100 101 Q60 109 20 101Z" fill="#5cbf4f" stroke="#2c7a34" strokeWidth={2.5} />
      <path d="M60 98 Q86 98 98 100 Q74 106 40 104 Q52 99 60 98Z" fill="#000" fillOpacity={0.12} />
      <path d="M30 95 Q42 90 56 90 Q40 93 32 97Z" fill="#fff" fillOpacity={0.45} />
      {/* helai rumput */}
      <path d="M26 98 l2 -7 l2 7 M34 95 l2 -6 l2 6 M84 95 l2 -6 l2 6 M91 98 l2 -7 l2 7" fill="#3fa846" stroke="#2c7a34" strokeWidth={1.5} />
      {/* bunga kecil */}
      <circle cx="31" cy="99" r="2.6" fill="#ff5c9d" stroke="#a8325f" strokeWidth={1} />
      <circle cx="89" cy="100" r="2.6" fill="#ffc53d" stroke="#a77610" strokeWidth={1} />
      {/* batang */}
      <path d="M51 99 Q55 88 54 70 L66 70 Q65 88 70 99 Q60 102 51 99Z" fill="#8a5a2b" stroke="#4a2f14" strokeWidth={2.5} />
      <path d="M61 72 L66 70 Q65 88 70 99 Q65 100.5 62 100.5 Q63 86 61 72Z" fill="#000" fillOpacity={0.2} />
      <path d="M56 74 Q57 86 55 96" fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={2} />
      <path d="M58 84 q2 -2 1 -5" fill="none" stroke="#4a2f14" strokeWidth={1.2} />
      {/* dahan */}
      <path d="M63 78 Q70 74 74 70" fill="none" stroke="#4a2f14" strokeWidth={5.5} />
      <path d="M63 78 Q70 74 74 70" fill="none" stroke="#8a5a2b" strokeWidth={3} />
      {/* garis tepi daun lalu isi, supaya jadi satu siluet */}
      {DAUN.map(([x, y, r]) => (
        <circle key={`o${x}${y}`} cx={x} cy={y} r={r + 1.3} fill="#1d5e34" />
      ))}
      {DAUN.map(([x, y, r]) => (
        <circle key={`b${x}${y}`} cx={x} cy={y} r={r - 1.2} fill="#1f8a4a" />
      ))}
      {/* lapisan tengah */}
      {DAUN.map(([x, y, r]) => (
        <circle key={`m${x}${y}`} cx={x - r * 0.15} cy={y - r * 0.2} r={r * 0.7} fill="#33b062" />
      ))}
      {/* sorot terang */}
      {DAUN.map(([x, y, r]) => (
        <circle key={`h${x}${y}`} cx={x - r * 0.3} cy={y - r * 0.38} r={r * 0.36} fill="#86da5e" fillOpacity={0.9} />
      ))}
      <circle cx="47" cy="30" r="2.2" fill="#fff" fillOpacity={0.7} />
      <circle cx="30" cy="54" r="1.6" fill="#fff" fillOpacity={0.6} />
      <circle cx="54" cy="24" r="1.4" fill="#fff" fillOpacity={0.6} />
      {/* buah */}
      {[
        [44, 58],
        [72, 40],
        [80, 64],
        [58, 46],
      ].map(([x, y]) => (
        <g key={`f${x}`}>
          <circle cx={x} cy={y} r={3.6} fill="#f0433b" stroke="#8e1f1f" strokeWidth={1.3} />
          <circle cx={x - 1.2} cy={y - 1.2} r={1.1} fill="#fff" fillOpacity={0.8} />
        </g>
      ))}
      {/* burung biru di dahan kanan */}
      <path d="M96 47 L103 44 L101 50Z" fill="#1f5fc4" stroke="#163a75" strokeWidth={1.5} />
      <ellipse cx="91" cy="48" rx="8" ry="6.5" fill="#2f7ff0" stroke="#163a75" strokeWidth={2} />
      <path d="M86 51 Q91 55 97 50 Q93 54 87 53Z" fill="#000" fillOpacity={0.18} />
      <path d="M88 47 Q93 44 97 48 Q92 50 88 47Z" fill="#1f5fc4" stroke="#163a75" strokeWidth={1.2} />
      <circle cx="85" cy="42" r="5" fill="#2f7ff0" stroke="#163a75" strokeWidth={2} />
      <path d="M83 46 Q86 48 89 46" fill="#ffc53d" fillOpacity={0.9} />
      <path d="M80.5 41 L76.5 43 L80.8 44Z" fill="#ff7a1a" stroke="#9a4310" strokeWidth={1} />
      <circle cx="83.5" cy="41" r="1.3" fill="#1f2a44" />
      <circle cx="83.1" cy="40.5" r="0.5" fill="#fff" />
      <circle cx="87" cy="39.5" r="1.4" fill="#fff" fillOpacity={0.5} />
    </g>
  ),

  // 14 Struktur Tumbuhan: bunga matahari dalam pot tanah liat
  14: () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* batang */}
      <path d="M60 50 Q56 64 60 82" fill="none" stroke="#17663f" strokeWidth={8} />
      <path d="M60 50 Q56 64 60 82" fill="none" stroke="#22b06b" strokeWidth={4.5} />
      <path d="M59 54 Q56.5 64 58.5 76" fill="none" stroke="#fff" strokeOpacity={0.4} strokeWidth={1.4} />
      {/* daun kiri */}
      <path d="M58.5 71 Q44 53 24 59 Q36 80 58.5 73.5Z" fill="#22b06b" stroke="#17663f" strokeWidth={2.2} />
      <path d="M58.5 73.5 Q40 72 30 64 Q38 77 58.5 73.5Z" fill="#000" fillOpacity={0.16} />
      <path d="M57 71.5 Q42 62 28 60.5" fill="none" stroke="#17663f" strokeWidth={1.3} />
      <path d="M33 59 Q43 56 51 61" fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={1.6} />
      {/* daun kanan */}
      <path d="M59 63 Q71 44 94 48 Q84 70 59 66Z" fill="#2fc178" stroke="#17663f" strokeWidth={2.2} />
      <path d="M59 66 Q77 64 89 55 Q83 69 59 66Z" fill="#000" fillOpacity={0.16} />
      <path d="M60.5 64 Q74 53 90 49.5" fill="none" stroke="#17663f" strokeWidth={1.3} />
      <path d="M67 53 Q76 47.5 87 47.5" fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={1.6} />
      {/* pot: badan */}
      <path d="M41 86 L79 86 L74.5 104 Q60 107 45.5 104Z" fill="#d9733a" stroke="#7a3416" strokeWidth={2.5} />
      <path d="M66 86 L79 86 L74.5 104 Q70 105.5 64 105.8Z" fill="#000" fillOpacity={0.17} />
      <path d="M46 89 L48.5 101" stroke="#fff" strokeOpacity={0.4} strokeWidth={2.5} />
      <path d="M54 95 q4 -2 8 0 q4 2 8 0" fill="none" stroke="#7a3416" strokeOpacity={0.45} strokeWidth={1.5} />
      {/* pot: bibir */}
      <rect x="36" y="77" width="48" height="11" rx="3" fill="#e8854a" stroke="#7a3416" strokeWidth={2.5} />
      <path d="M38 84.5 L82 84.5 L82 86 Q82 87.5 80 87.5 L40 87.5 Q38 87.5 38 86Z" fill="#000" fillOpacity={0.15} />
      <path d="M40 80 L68 80" stroke="#fff" strokeOpacity={0.5} strokeWidth={2} />
      <ellipse cx="60" cy="77.5" rx="20" ry="2.6" fill="#5b3a1c" stroke="#7a3416" strokeWidth={1.2} />
      {/* kelopak belakang */}
      {KELOPAK.map((a) => (
        <ellipse key={`kb${a}`} cx="60" cy="24" rx="6.4" ry="10.5" transform={`rotate(${a + 15} 60 38)`} fill="#f39a1e" stroke="#a35a0c" strokeWidth={1.8} />
      ))}
      {/* kelopak depan */}
      {KELOPAK.map((a) => (
        <g key={`kd${a}`} transform={`rotate(${a} 60 38)`}>
          <ellipse cx="60" cy="25" rx="6.4" ry="10.5" fill="#ffc53d" stroke="#b97d0f" strokeWidth={1.8} />
          <path d="M58.2 18 Q57.6 24 58.6 29" fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={1.6} />
          <path d="M63.5 22 Q64.6 27 62.5 33" fill="none" stroke="#c97a00" strokeOpacity={0.35} strokeWidth={2} />
        </g>
      ))}
      {/* cakram biji */}
      <circle cx="60" cy="38" r="12.5" fill="#7a4e22" stroke="#3b2a1a" strokeWidth={2.2} />
      <path d="M69 30 A12.5 12.5 0 0 1 60 50.5 A10.5 10.5 0 0 0 69 30Z" fill="#000" fillOpacity={0.25} />
      {BIJI.map(([x, y], i) => (
        <circle key={`s${i}`} cx={x} cy={y} r={1.05} fill="#3b2a1a" fillOpacity={0.75} />
      ))}
      <ellipse cx="54.5" cy="32" rx="3.8" ry="2.4" fill="#fff" fillOpacity={0.35} transform="rotate(-30 54.5 32)" />
    </g>
  ),

  // 15 Organ Tubuh: jantung lucu dengan pembuluh dan garis denyut
  15: () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* pembuluh biru kiri (vena kava) */}
      <path d="M40 52 Q37 38 38 22" fill="none" stroke="#1a3f86" strokeWidth={12} />
      <path d="M40 52 Q37 38 38 22" fill="none" stroke="#2f7ff0" strokeWidth={7.5} />
      <path d="M36.6 44 Q35.2 34 36 25" fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={2} />
      {/* arteri pulmonalis biru kanan */}
      <path d="M68 52 Q74 36 86 32" fill="none" stroke="#1a3f86" strokeWidth={12} />
      <path d="M68 52 Q74 36 86 32" fill="none" stroke="#4b93f5" strokeWidth={7.5} />
      <path d="M71 42 Q75 35 82 32" fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={2} />
      {/* aorta: lengkung merah */}
      <path d="M54 54 Q50 36 54 27 Q60 18 70 22 Q76 25 76 34" fill="none" stroke="#8e1f1f" strokeWidth={13} />
      <path d="M54 54 Q50 36 54 27 Q60 18 70 22 Q76 25 76 34" fill="none" stroke="#f0433b" strokeWidth={8.5} />
      {/* cabang kecil aorta */}
      {[
        [57, 22, 55, 15],
        [63, 20, 63, 13.5],
        [69, 21, 71, 15],
      ].map(([x1, y1, x2, y2]) => (
        <g key={`c${x1}`}>
          <path d={`M${x1} ${y1} L${x2} ${y2}`} stroke="#8e1f1f" strokeWidth={7} />
          <path d={`M${x1} ${y1 + 1} L${x2} ${y2}`} stroke="#f0433b" strokeWidth={3.5} />
        </g>
      ))}
      <path d="M52.6 44 Q51 35 54.5 28 Q59 22 66 22" fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={2} />
      {/* badan jantung */}
      <path
        d="M31 58 C29 44 42 39 53 45 C61 39 80 37 90 47 C101 59 97 80 83 94 C75 102 66 105 60 104 C45 101 32 82 31 58Z"
        fill="#f0525a"
        stroke="#8e1f1f"
        strokeWidth={2.8}
      />
      {/* bayangan kanan bawah */}
      <path d="M92 52 C99 66 95 82 83 94 C75 102 66 105 60 104 C72 98 84 86 88 74 C91 66 92 58 92 52Z" fill="#000" fillOpacity={0.18} />
      <path d="M60 104 C50 102 41 95 36 87 C45 94 54 97 64 98Z" fill="#000" fillOpacity={0.1} />
      {/* alur miring antar bilik */}
      <path d="M63 47 Q66 68 82 88" fill="none" stroke="#b02a30" strokeOpacity={0.75} strokeWidth={2.4} />
      {/* pembuluh koroner kecil */}
      <path d="M66 60 Q74 60 82 54 M72 76 Q80 76 88 68" fill="none" stroke="#b02a30" strokeOpacity={0.75} strokeWidth={1.6} />
      <path d="M62 58 Q52 62 44 58" fill="none" stroke="#2f7ff0" strokeOpacity={0.8} strokeWidth={1.6} />
      {/* sorot */}
      <path d="M36 58 C36 50 42 46 49 47 C43 51 40 56 39 63 C38 67 35 65 36 58Z" fill="#fff" fillOpacity={0.55} />
      <circle cx="41" cy="70" r="2.2" fill="#fff" fillOpacity={0.5} />
      <ellipse cx="80" cy="52" rx="5" ry="2.6" fill="#fff" fillOpacity={0.35} transform="rotate(-25 80 52)" />
      {/* garis denyut */}
      <path d="M15 82 L36 82 L42 72 L49 94 L55 66 L60 82 L105 82" fill="none" stroke="#0d6e64" strokeWidth={6} />
      <path d="M15 82 L36 82 L42 72 L49 94 L55 66 L60 82 L105 82" fill="none" stroke="#fff" strokeWidth={2.6} />
      <circle cx="105" cy="82" r="3.4" fill="#12b3a3" stroke="#0d6e64" strokeWidth={1.8} />
    </g>
  ),

  // 16 Pewarisan Sifat: heliks ganda DNA
  16: () => (
    <g strokeLinejoin="round" strokeLinecap="round" fill="none">
      {/* untai belakang: garis tepi lalu isi */}
      {DNA_SEG.map((s) => (
        <path key={`bo${s.i}`} d={s.aDepan ? s.b : s.a} stroke="#1f2a44" strokeWidth={11} />
      ))}
      {DNA_SEG.map((s) => (
        <path key={`bf${s.i}`} d={s.aDepan ? s.b : s.a} stroke={s.aDepan ? '#6a3fc9' : '#1f5fc4'} strokeWidth={6.5} />
      ))}
      {/* anak tangga pasangan basa */}
      {DNA_ANAK.map((r) => {
        const m = (r.x1 + r.x2) / 2
        return (
          <g key={`r${r.k}`}>
            <path d={`M${r.x1} ${r.y} L${r.x2} ${r.y}`} stroke="#1f2a44" strokeWidth={7} />
            <path d={`M${r.x1} ${r.y} L${m - 0.6} ${r.y}`} stroke={r.warna[0]} strokeWidth={3.8} />
            <path d={`M${m + 0.6} ${r.y} L${r.x2} ${r.y}`} stroke={r.warna[1]} strokeWidth={3.8} />
            <path d={`M${r.x1 + 1} ${r.y - 0.9} L${r.x2 - 1} ${r.y - 0.9}`} stroke="#fff" strokeOpacity={0.45} strokeWidth={1} />
          </g>
        )
      })}
      {/* untai depan */}
      {DNA_SEG.map((s) => (
        <path key={`fo${s.i}`} d={s.aDepan ? s.a : s.b} stroke="#1f2a44" strokeWidth={12} />
      ))}
      {DNA_SEG.map((s) => (
        <path key={`ff${s.i}`} d={s.aDepan ? s.a : s.b} stroke={s.aDepan ? '#2f7ff0' : '#8e5cf6'} strokeWidth={7.5} />
      ))}
      {DNA_SEG.map((s) => (
        <path key={`fh${s.i}`} d={s.aDepan ? s.a : s.b} stroke="#fff" strokeOpacity={0.4} strokeWidth={2.2} transform="translate(-1.6 -0.6)" />
      ))}
    </g>
  ),

  // 17 Bioteknologi: tabung reaksi berisi kultur hijau di rak kayu
  17: () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* cahaya pendar di sekitar tabung */}
      <ellipse cx="45" cy="72" rx="16" ry="20" fill="#7cf0a8" fillOpacity={0.28} />
      <ellipse cx="77" cy="76" rx="15" ry="17" fill="#c6f26a" fillOpacity={0.26} />
      {/* rak: alas dan kaki */}
      <rect x="16" y="96" width="88" height="9" rx="3" fill="#a8743f" stroke="#4a2f14" strokeWidth={2.5} />
      <path d="M18 101.5 L102 101.5 L102 102 Q102 103.5 100 103.5 L20 103.5 Q18 103.5 18 102Z" fill="#000" fillOpacity={0.18} />
      <rect x="20" y="66" width="7" height="32" rx="2" fill="#8a5a2b" stroke="#4a2f14" strokeWidth={2.2} />
      <rect x="93" y="66" width="7" height="32" rx="2" fill="#8a5a2b" stroke="#4a2f14" strokeWidth={2.2} />
      <path d="M24.5 70 L24.5 94 M97.5 70 L97.5 94" stroke="#000" strokeOpacity={0.18} strokeWidth={2.5} />
      <path d="M19 98.5 L80 98.5" stroke="#fff" strokeOpacity={0.4} strokeWidth={1.8} />
      {/* tabung kiri */}
      <path d="M36 30 L54 30 L54 92 A9 9 0 0 1 36 92Z" fill="#e6f6ff" fillOpacity={0.85} stroke="#2e4a66" strokeWidth={2.5} />
      <path d="M37.3 52 Q45 49 52.7 52 L52.7 92 A7.7 7.7 0 0 1 37.3 92Z" fill="#22b06b" />
      <path d="M46 52 Q50 50.5 52.7 52 L52.7 92 A7.7 7.7 0 0 1 46 99.4Z" fill="#000" fillOpacity={0.15} />
      <path d="M37.3 52 Q45 49 52.7 52 Q45 55 37.3 52Z" fill="#8af5b4" />
      {[
        [42, 64, 2.2],
        [48, 74, 1.6],
        [41, 82, 2.6],
        [47, 90, 1.4],
        [44, 58, 1.2],
      ].map(([x, y, r]) => (
        <circle key={`gl${y}`} cx={x} cy={y} r={r} fill="#b9ffd4" fillOpacity={0.85} />
      ))}
      <path d="M39.6 34 L39.6 86" stroke="#fff" strokeOpacity={0.7} strokeWidth={2.4} />
      <rect x="33.5" y="27" width="23" height="5.5" rx="2.5" fill="#d9f0ff" stroke="#2e4a66" strokeWidth={2.2} />
      {/* tunas daun keluar dari tabung kiri */}
      <path d="M45 50 Q44 36 46 22" fill="none" stroke="#17663f" strokeWidth={4.5} />
      <path d="M45 50 Q44 36 46 22" fill="none" stroke="#3fcf7f" strokeWidth={2.2} />
      <path d="M46 24 Q38 13 28 17 Q34 27 46 24Z" fill="#3fcf7f" stroke="#17663f" strokeWidth={2} />
      <path d="M46 24 Q36 24 31 19 Q36 26 46 24Z" fill="#000" fillOpacity={0.15} />
      <path d="M33 18 Q38 16.5 42 19.5" fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={1.4} />
      <path d="M46.5 22 Q54 11 64 14 Q59 25 46.5 22Z" fill="#22b06b" stroke="#17663f" strokeWidth={2} />
      <path d="M46.5 22 Q55 22 61 17 Q58 24 46.5 22Z" fill="#000" fillOpacity={0.15} />
      <path d="M51 16 Q55 13.5 60 14.5" fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={1.4} />
      {/* tabung kanan */}
      <path d="M69 40 L85 40 L85 92 A8 8 0 0 1 69 92Z" fill="#e6f6ff" fillOpacity={0.85} stroke="#2e4a66" strokeWidth={2.5} />
      <path d="M70.3 60 Q77 57.5 83.7 60 L83.7 92 A6.7 6.7 0 0 1 70.3 92Z" fill="#8bd63a" />
      <path d="M78 59 Q81 58.8 83.7 60 L83.7 92 A6.7 6.7 0 0 1 78 98.6Z" fill="#000" fillOpacity={0.15} />
      <path d="M70.3 60 Q77 57.5 83.7 60 Q77 62.5 70.3 60Z" fill="#dcff9a" />
      {[
        [74, 70, 1.8],
        [79, 78, 1.3],
        [74, 86, 2.2],
      ].map(([x, y, r]) => (
        <circle key={`gr${y}`} cx={x} cy={y} r={r} fill="#f3ffd0" fillOpacity={0.85} />
      ))}
      <path d="M72.4 44 L72.4 86" stroke="#fff" strokeOpacity={0.7} strokeWidth={2.2} />
      <rect x="66.5" y="37" width="21" height="5.5" rx="2.5" fill="#d9f0ff" stroke="#2e4a66" strokeWidth={2.2} />
      {/* kilau pendar */}
      <path d="M33 46 L34.6 50.4 L39 52 L34.6 53.6 L33 58 L31.4 53.6 L27 52 L31.4 50.4Z" fill="#ffe680" stroke="#b98a12" strokeWidth={1.2} />
      <path d="M90 50 L91 53 L94 54 L91 55 L90 58 L89 55 L86 54 L89 53Z" fill="#ffe680" stroke="#b98a12" strokeWidth={1.1} />
      {/* gelembung yang naik */}
      <circle cx="80" cy="31" r="2.6" fill="#dcff9a" stroke="#4f8a1c" strokeWidth={1.3} />
      <circle cx="84" cy="25" r="1.8" fill="#dcff9a" stroke="#4f8a1c" strokeWidth={1.2} />
      {/* papan atas rak di depan tabung */}
      <rect x="16" y="64" width="88" height="10" rx="3" fill="#b9824a" stroke="#4a2f14" strokeWidth={2.5} />
      <path d="M18 70.5 L102 70.5 L102 71 Q102 72.5 100 72.5 L20 72.5 Q18 72.5 18 71Z" fill="#000" fillOpacity={0.18} />
      <path d="M20 67 L58 67" stroke="#fff" strokeOpacity={0.45} strokeWidth={1.8} />
      <path d="M62 68 q6 -1.5 12 0 M86 67.5 q5 1 10 0" fill="none" stroke="#6b4b26" strokeOpacity={0.55} strokeWidth={1.2} />
    </g>
  ),
}
