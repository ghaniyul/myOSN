import type { ReactElement } from 'react'

/** Seni stiker hiasan peta, viewBox 0 0 120 120. */

const GARIS = '#3b2a1a'

// Titik pada lingkaran, sudut 0 = atas, searah jarum jam.
function titik(cx: number, cy: number, r: number, deg: number): [number, number] {
  const a = (deg * Math.PI) / 180
  return [cx + r * Math.sin(a), cy - r * Math.cos(a)]
}

function pt(p: [number, number]) {
  return `${p[0].toFixed(2)},${p[1].toFixed(2)}`
}

// Satu burung camar menghadap kanan, koordinat lokal kira-kira -28..28.
function Camar({ x, y, s, balik }: { x: number; y: number; s: number; balik?: boolean }) {
  const tepi = '#5d6a78'
  return (
    <g transform={`translate(${x} ${y}) scale(${balik ? -s : s} ${s})`}>
      {/* ekor */}
      <path d="M-13,1 L-29,5 L-27,11 L-13,11 Z" fill="#8b96a3" stroke={tepi} strokeWidth="2.2" strokeLinejoin="round" />
      {/* kaki */}
      <g stroke="#e9781a" strokeWidth="3.4" strokeLinecap="round" fill="none">
        <path d="M-4,14 L-5,23 M-10,24 L-1,24" />
        <path d="M5,14 L5,23 M0,24 L10,24" />
      </g>
      {/* badan */}
      <path
        d="M-18,6 C-19,-6 -8,-12 3,-11 C13,-10 18,-2 17,6 C16,15 6,18 -2,18 C-12,18 -18,14 -18,6 Z"
        fill="#ffffff"
        stroke={tepi}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M-17,8 C-13,15 7,17 16,8 C14,16 5,18 -2,18 C-10,18 -16,14 -17,8 Z" fill="#1f2a44" fillOpacity="0.13" />
      {/* kepala */}
      <circle cx="8" cy="-17" r="10.5" fill="#ffffff" stroke={tepi} strokeWidth="2.4" />
      <ellipse cx="5" cy="-9" rx="7" ry="5" fill="#ffffff" />
      <path d="M-1.5,-14 C0,-8 9,-6 15,-10 C10,-9.5 3,-10 -1.5,-14 Z" fill="#1f2a44" fillOpacity="0.1" />
      {/* sayap */}
      <path
        d="M-18,0 C-12,-9 4,-8 9,1 C7,10 -6,12 -18,0 Z"
        fill="#b9c4cf"
        stroke={tepi}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M-18,0 C-15,4 -10,6.5 -5,8 C-11,9.5 -16,6 -18,0 Z" fill="#2b3340" />
      <path d="M-1,4 C1,6 3,6 5,5 M-6,5 C-4,7 -2,7.5 0,7" stroke={tepi} strokeOpacity="0.6" strokeWidth="1.3" strokeLinecap="round" fill="none" />
      <path d="M-10,-3 C-5,-6 2,-5 5,-1" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="2" strokeLinecap="round" fill="none" />
      {/* paruh */}
      <path d="M17,-19.5 L29,-15.5 L17,-11.5 Z" fill="#ffb02e" stroke="#c2620a" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M17,-15.5 L29,-15.5 L17,-11.5 Z" fill="#e9781a" fillOpacity="0.7" />
      <circle cx="25" cy="-14.6" r="1.3" fill="#f0433b" />
      {/* mata dan pipi */}
      <circle cx="12" cy="-19.5" r="2.3" fill="#1f2a44" />
      <circle cx="12.8" cy="-20.3" r="0.85" fill="#ffffff" />
      <ellipse cx="10.5" cy="-13.5" rx="2.6" ry="1.6" fill="#ff5c9d" fillOpacity="0.45" />
    </g>
  )
}

export const HIASAN: Record<string, () => ReactElement> = {
  camar: () => (
    <g>
      <Camar x={36} y={52} s={0.8} />
      <Camar x={84} y={50} s={0.8} balik />
      <Camar x={59} y={74} s={0.95} />
    </g>
  ),

  paku: () => (
    <g>
      <g transform="rotate(14 60 60)">
        {/* jarum */}
        <path d="M56.5,66 L60,104 L63.5,66 Z" fill="#c9d1da" stroke="#5f6b79" strokeWidth="2" strokeLinejoin="round" />
        <path d="M58.6,68 L60,98" stroke="#ffffff" strokeOpacity="0.8" strokeWidth="1.4" strokeLinecap="round" />
        {/* leher */}
        <path d="M50,58 L52,70 C54,73 66,73 68,70 L70,58 Z" fill="#c42a24" stroke="#7a1712" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M53,61 L54,69" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" />
        {/* kepala bulat */}
        <circle cx="60" cy="38" r="24" fill="#f0433b" stroke="#7a1712" strokeWidth="2.6" />
        <path d="M84,38 A24,24 0 0 1 40,51 C52,58 72,56 80,44 C82,41 83,39 84,38 Z" fill="#a51f1a" fillOpacity="0.55" />
        <path d="M44,46 C50,58 72,60 82,46" stroke="#a51f1a" strokeOpacity="0.4" strokeWidth="3" fill="none" strokeLinecap="round" />
        <ellipse cx="50" cy="27" rx="9" ry="6" transform="rotate(-35 50 27)" fill="#ffffff" fillOpacity="0.55" />
        <circle cx="45.5" cy="35" r="2.6" fill="#ffffff" fillOpacity="0.85" />
        <circle cx="70" cy="22" r="1.6" fill="#ffffff" fillOpacity="0.5" />
      </g>
    </g>
  ),

  tanya: () => {
    const kait = 'M40,46 C40,33 50,27 60,27 C72,27 81,35 81,45 C81,55 72,59 66,63 C61,67 60,70 60,74'
    return (
      <g strokeLinecap="round" strokeLinejoin="round" fill="none">
        {/* kotak tak terlihat, melebarkan area filter agar goresan tebal tidak terpotong */}
        <rect x="20" y="10" width="80" height="100" />
        {/* garis tepi */}
        <path d={kait} stroke="#16469c" strokeWidth="26" />
        <circle cx="60" cy="93" r="13" fill="#16469c" />
        {/* bayangan kanan bawah */}
        <path d={kait} stroke="#1f5fcc" strokeWidth="20.5" />
        <circle cx="60" cy="93" r="10.2" fill="#1f5fcc" />
        {/* warna dasar sedikit ke kiri atas */}
        <path d={kait} stroke="#2f7ff0" strokeWidth="17" transform="translate(-1.6 -1.8)" />
        <circle cx="58.6" cy="91.4" r="8.2" fill="#2f7ff0" />
        {/* sorot */}
        <path d="M45,45 C45.5,37 52,32.5 60,32.5" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="5" />
        <path d="M72,33 C75,35 76.5,38 76.5,41" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="3" />
        <path d="M63,64 C60.5,66.5 59.5,68.5 59,71" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="3" />
        <circle cx="55.6" cy="88.6" r="2.6" fill="#ffffff" fillOpacity="0.7" />
        <circle cx="45" cy="52" r="1.6" fill="#ffffff" fillOpacity="0.8" />
      </g>
    )
  },

  panah: () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path
        d="M28,16 L28,89 L46,71 L60,103 L70,99 L56,67 L79,67 Z"
        fill="#2f7ff0"
        stroke="#16469c"
        strokeWidth="7"
      />
      {/* sisi gelap */}
      <path d="M46,71 L60,103 L70,99 L56,67 L79,67 L66,68 L58,72 Z" fill="#1d5fd0" />
      <path d="M28,89 L46,71 L52,82 L36,84 Z" fill="#1d5fd0" fillOpacity="0.6" />
      {/* sorot kiri */}
      <path d="M33,26 L33,74 L37.5,69 L37.5,31 Z" fill="#ffffff" fillOpacity="0.5" />
      <path d="M40,32 L64,59" stroke="#ffffff" strokeOpacity="0.3" strokeWidth="3" />
      <circle cx="33" cy="22" r="2.2" fill="#ffffff" fillOpacity="0.85" />
      <path d="M61,93 L65.5,91" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="2.4" />
    </g>
  ),

  pohon: () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* gundukan rumput */}
      <ellipse cx="60" cy="99" rx="26" ry="7" fill="#7cc35a" stroke="#3f7d2c" strokeWidth="2.4" />
      <path d="M38,100 C48,105 72,105 84,100 C78,104 70,106 60,106 C50,106 42,104 38,100 Z" fill="#3f7d2c" fillOpacity="0.35" />
      {/* batang */}
      <path d="M54,78 L53,98 C56,100 64,100 67,98 L66,78 Z" fill="#8a5a2b" stroke={GARIS} strokeWidth="2.4" />
      <path d="M61,80 L62,97 C64,97.5 65.5,97.5 67,97 L66,80 Z" fill="#000000" fillOpacity="0.18" />
      {/* tingkat bawah */}
      <path d="M60,38 C70,52 82,66 92,80 C82,88 72,84 66,86 C62,88 58,88 54,86 C48,84 38,88 28,80 C38,66 50,52 60,38 Z" fill="#22b06b" stroke="#0f6b3d" strokeWidth="2.6" />
      <path d="M60,40 C70,54 82,66 92,80 C82,88 72,84 66,86 C64,86.5 62,87 60,87 Z" fill="#0f6b3d" fillOpacity="0.28" />
      <path d="M44,70 C48,64 52,58 56,52" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="3" fill="none" />
      {/* tingkat tengah */}
      <path d="M60,26 C68,38 76,48 84,60 C76,66 69,63 64,65 C61,66 59,66 56,65 C51,63 44,66 36,60 C44,48 52,38 60,26 Z" fill="#2fc27a" stroke="#0f6b3d" strokeWidth="2.6" />
      <path d="M60,28 C68,40 76,48 84,60 C76,66 69,63 64,65 C62.5,65.5 61,66 60,66 Z" fill="#0f6b3d" fillOpacity="0.26" />
      <path d="M46,54 C49,48 52,43 56,37" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="3" fill="none" />
      {/* tingkat atas */}
      <path d="M60,14 C65,22 70,30 76,40 C70,45 65,43 62,44 C60.5,44.6 59.5,44.6 58,44 C55,43 50,45 44,40 C50,30 55,22 60,14 Z" fill="#45d38d" stroke="#0f6b3d" strokeWidth="2.6" />
      <path d="M60,16 C65,24 70,30 76,40 C70,45 65,43 62,44 C61.3,44.3 60.6,44.5 60,44.5 Z" fill="#0f6b3d" fillOpacity="0.24" />
      <path d="M51,34 C53,29 55,25 58,21" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="3" fill="none" />
      {/* titik cahaya */}
      <circle cx="40" cy="76" r="1.8" fill="#ffffff" fillOpacity="0.6" />
      <circle cx="48" cy="58" r="1.4" fill="#ffffff" fillOpacity="0.6" />
      <circle cx="71" cy="76" r="1.6" fill="#0f6b3d" fillOpacity="0.4" />
      <circle cx="69" cy="55" r="1.4" fill="#0f6b3d" fillOpacity="0.4" />
    </g>
  ),

  peti: () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* sinar emas */}
      {[-84, -58, -30, 0, 30, 58, 84].map((d) => {
        const R = Math.abs(d) > 70 ? 46 : Math.abs(d) > 40 ? 44 : 38
        const a = titik(60, 52, R, d - 7)
        const b = titik(60, 52, R, d + 7)
        return <path key={d} d={`M60,52 L${pt(a)} L${pt(b)} Z`} fill="#ffd75e" stroke="#f0a81e" strokeWidth="1.5" strokeLinejoin="round" />
      })}
      <ellipse cx="60" cy="44" rx="38" ry="22" fill="#fff1b8" />
      {/* rongga dalam */}
      <path d="M26,60 L31,48 L89,48 L94,60 Z" fill="#3b2a1a" />
      <g stroke="#a86d0c" strokeWidth="1.4">
        <ellipse cx="44" cy="56" rx="7" ry="3.6" fill="#ffc53d" />
        <ellipse cx="56" cy="54" rx="7" ry="3.6" fill="#ffd75e" />
        <ellipse cx="69" cy="55" rx="7" ry="3.6" fill="#ffc53d" />
        <ellipse cx="80" cy="57" rx="6" ry="3.2" fill="#ffd75e" />
      </g>
      <circle cx="54" cy="53" r="1.4" fill="#ffffff" />
      {/* tutup terangkat */}
      <path d="M24,48 L24,38 C24,20 96,20 96,38 L96,48 Z" fill="#a0662e" stroke={GARIS} strokeWidth="2.6" />
      <path d="M78,26 C90,30 96,34 96,38 L96,48 L80,48 Z" fill="#000000" fillOpacity="0.18" />
      <path d="M30,36 C34,28 48,25 58,25" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="3" fill="none" />
      <path d="M24,40 L96,40" stroke="#6b4b26" strokeWidth="1.6" />
      <path d="M24,45 L96,45" fill="none" stroke="#ffc53d" strokeWidth="5" />
      <path d="M24,47.5 L96,47.5" stroke="#8a5a12" strokeWidth="1.2" />
      <path d="M30,24.5 L30,46 L37,46 L37,22.4 Z M83,22.4 L83,46 L90,46 L90,24.5 Z" fill="#ffc53d" stroke="#8a5a12" strokeWidth="1.6" />
      {/* badan peti */}
      <rect x="24" y="58" width="72" height="40" rx="4" fill="#a0662e" stroke={GARIS} strokeWidth="2.6" />
      <path d="M26,72 L94,72 M26,85 L94,85" stroke="#6b4b26" strokeWidth="1.8" />
      <path d="M80,59.5 L94.5,59.5 L94.5,96.5 L80,96.5 Z" fill="#000000" fillOpacity="0.18" />
      <path d="M28,64 L28,93" stroke="#ffffff" strokeOpacity="0.3" strokeWidth="2.4" />
      {/* lis emas */}
      <g fill="#ffc53d" stroke="#8a5a12" strokeWidth="1.6">
        <rect x="30" y="58" width="7" height="40" />
        <rect x="83" y="58" width="7" height="40" />
        <rect x="24" y="58" width="72" height="5" />
      </g>
      <path d="M31.5,65 L31.5,94 M84.5,65 L84.5,94" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.6" />
      {/* gembok */}
      <rect x="51" y="57" width="18" height="18" rx="4" fill="#ffc53d" stroke="#8a5a12" strokeWidth="2" />
      <path d="M60,62 m-2.6,0 a2.6,2.6 0 1 1 5.2,0 L61.6,70 L58.4,70 Z" fill="#3b2a1a" />
      <circle cx="54.5" cy="60.5" r="1.4" fill="#ffffff" />
      {/* kilau */}
      <path d="M100,20 L102,25 L107,27 L102,29 L100,34 L98,29 L93,27 L98,25 Z" fill="#fff3c2" stroke="#f0a81e" strokeWidth="1.2" />
      <path d="M20,20 L21.5,24 L25.5,25.5 L21.5,27 L20,31 L18.5,27 L14.5,25.5 L18.5,24 Z" fill="#fff3c2" stroke="#f0a81e" strokeWidth="1.2" />
    </g>
  ),

  kamera: () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* tali */}
      <path d="M24,50 C22,30 40,16 60,16 C80,16 98,30 96,50" fill="none" stroke="#3b2a1a" strokeWidth="8" />
      <path d="M24,50 C22,30 40,16 60,16 C80,16 98,30 96,50" fill="none" stroke="#6b4b26" strokeWidth="5" />
      <path d="M24,50 C22,30 40,16 60,16 C80,16 98,30 96,50" fill="none" stroke="#d6a86a" strokeWidth="1.2" strokeDasharray="3 3" />
      {/* foto keluar */}
      <rect x="38" y="82" width="44" height="22" rx="2" fill="#ffffff" stroke="#8b96a3" strokeWidth="2" />
      <rect x="42" y="88" width="36" height="12" fill="#7fd3ee" />
      <path d="M42,100 L52,92 L58,97 L66,90 L78,100 Z" fill="#22b06b" />
      <circle cx="72" cy="92" r="2.4" fill="#ffc53d" />
      {/* jendela bidik */}
      <rect x="28" y="30" width="20" height="12" rx="3" fill="#8b96a3" stroke="#2a3444" strokeWidth="2.4" />
      <rect x="32" y="33" width="12" height="6" rx="1.5" fill="#2a3444" />
      <circle cx="35" cy="35" r="1" fill="#ffffff" fillOpacity="0.8" />
      {/* badan */}
      <rect x="18" y="38" width="84" height="50" rx="10" fill="#e9e4da" stroke="#2a3444" strokeWidth="2.6" />
      <path d="M19.3,62 L100.7,62 L100.7,78 C100.7,83 97,86.7 92,86.7 L28,86.7 C23,86.7 19.3,83 19.3,78 Z" fill="#12b3a3" />
      <path d="M19.3,62 L100.7,62" stroke="#2a3444" strokeWidth="2" />
      <path d="M86,40 C94,40 100.7,44 100.7,50 L100.7,78 C100.7,83 97,86.7 92,86.7 L86,86.7 Z" fill="#000000" fillOpacity="0.13" />
      <path d="M24,46 C24,42.5 27,41 31,41 L50,41" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="2.6" fill="none" />
      {/* garis pelangi */}
      <g strokeWidth="3.4">
        <path d="M27,64 L27,84" stroke="#f0433b" />
        <path d="M30.4,64 L30.4,85" stroke="#ff7a1a" />
        <path d="M33.8,64 L33.8,85" stroke="#ffc53d" />
        <path d="M37.2,64 L37.2,85" stroke="#22b06b" />
        <path d="M40.6,64 L40.6,85" stroke="#2f7ff0" />
      </g>
      {/* celah foto */}
      <rect x="34" y="82.5" width="52" height="3.5" rx="1.75" fill="#1f2a44" />
      {/* lampu kilat */}
      <rect x="70" y="44" width="24" height="12" rx="2.5" fill="#fff8e1" stroke="#2a3444" strokeWidth="2" />
      <path d="M73,47 L91,47 M73,50 L91,50 M73,53 L91,53" stroke="#d8cfb8" strokeWidth="1.2" />
      <path d="M72,46 L78,46" stroke="#ffffff" strokeWidth="1.6" />
      {/* tombol rana */}
      <path d="M80,38 L80,34 C80,32 88,32 88,34 L88,38" fill="#f0433b" stroke="#7a1712" strokeWidth="2" />
      {/* lensa */}
      <circle cx="60" cy="62" r="20" fill="#2a3444" stroke="#141b2a" strokeWidth="2.4" />
      <circle cx="60" cy="62" r="16" fill="#58667a" />
      <circle cx="60" cy="62" r="12.5" fill="#1f3550" stroke="#141b2a" strokeWidth="1.6" />
      <circle cx="60" cy="62" r="7" fill="#2f6a9e" />
      <path d="M71,72 A12.5,12.5 0 0 1 52,72" fill="none" stroke="#12b3a3" strokeOpacity="0.6" strokeWidth="2" />
      <ellipse cx="55" cy="56" rx="4.6" ry="3" transform="rotate(-35 55 56)" fill="#ffffff" fillOpacity="0.75" />
      <circle cx="64" cy="66" r="1.6" fill="#ffffff" fillOpacity="0.6" />
      <path d="M46,52 A17,17 0 0 1 56,45.4" fill="none" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="2" />
    </g>
  ),

  pensil: () => (
    <g transform="rotate(-41 60 60)" strokeLinejoin="round" strokeLinecap="round">
      <g transform="translate(60 60)">
        {/* penghapus */}
        <path d="M-38,-9 L-46,-9 Q-52,-9 -52,-3 L-52,3 Q-52,9 -46,9 L-38,9 Z" fill="#ff8fb3" stroke="#a83e66" strokeWidth="2.2" />
        <path d="M-47,-6 L-41,-6" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="2" />
        <path d="M-50,4 Q-49,7.5 -46,7.5 L-38,7.5 L-38,4 Z" fill="#a83e66" fillOpacity="0.3" />
        {/* cincin logam */}
        <rect x="-38" y="-9.5" width="11" height="19" fill="#c9d1da" stroke="#5f6b79" strokeWidth="2.2" />
        <path d="M-34.5,-9 L-34.5,9 M-30.5,-9 L-30.5,9" stroke="#8b96a3" strokeWidth="1.4" />
        <path d="M-37,-6.5 L-28,-6.5" stroke="#ffffff" strokeOpacity="0.8" strokeWidth="1.6" />
        <rect x="-37" y="4" width="9" height="4.5" fill="#000000" fillOpacity="0.15" />
        {/* batang */}
        <rect x="-27" y="-9" width="53" height="18" fill="#ff7a1a" />
        <rect x="-27" y="-9" width="53" height="6" fill="#ffa04d" />
        <rect x="-27" y="3" width="53" height="6" fill="#d95a0a" />
        <path d="M-24,-6 L22,-6" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="2" />
        <path d="M-27,-9 L26,-9 L26,9 L-27,9" fill="none" stroke="#8a3a06" strokeWidth="2.2" />
        {/* kayu runcing */}
        <path d="M26,-9 Q29.5,-6 26,-3 Q29.5,0 26,3 Q29.5,6 26,9 L44,2.6 L44,-2.6 Z" fill="#f3c98b" stroke="#8a5a2b" strokeWidth="2" />
        <path d="M26,3 Q29.5,6 26,9 L44,2.6 L44,0 Z" fill="#b5803f" fillOpacity="0.45" />
        {/* grafit */}
        <path d="M44,-2.6 L52,0 L44,2.6 Z" fill="#3a3a44" stroke="#1f2a44" strokeWidth="1.8" />
        <circle cx="46" cy="-0.8" r="0.8" fill="#ffffff" fillOpacity="0.7" />
      </g>
    </g>
  ),

  krayon: () => (
    <g transform="rotate(-41 60 60)" strokeLinejoin="round" strokeLinecap="round">
      <g transform="translate(60 60)">
        {/* lilin belakang */}
        <path d="M-30,-8.5 L-47,-8.5 Q-50,-8.5 -50,-5 L-50,5 Q-50,8.5 -47,8.5 L-30,8.5 Z" fill="#22b06b" stroke="#0d5c34" strokeWidth="2.2" />
        <path d="M-48,4 L-30,4 L-30,7.5 L-46,7.5 Z" fill="#0d5c34" fillOpacity="0.35" />
        <path d="M-46,-5.5 L-33,-5.5" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="2" />
        {/* ujung depan */}
        <path d="M30,-8.5 L35,-8.5 L47,-3.5 Q50,-2.5 50,0 Q50,2.5 47,3.5 L35,8.5 L30,8.5 Z" fill="#22b06b" stroke="#0d5c34" strokeWidth="2.2" />
        <path d="M30,3.5 L47,3.5 L35,8.5 L30,8.5 Z" fill="#0d5c34" fillOpacity="0.35" />
        <path d="M36,-5.5 L45,-2.5" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="2" />
        {/* pembungkus kertas */}
        <rect x="-31" y="-10" width="62" height="20" rx="1.5" fill="#2fbf77" stroke="#0d5c34" strokeWidth="2.2" />
        <rect x="-29.9" y="3.5" width="59.8" height="5.4" fill="#0d5c34" fillOpacity="0.28" />
        <path d="M-28,-6.5 L28,-6.5" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="2" />
        <g fill="#127a45">
          <rect x="-27" y="-9" width="5" height="18" />
          <rect x="22" y="-9" width="5" height="18" />
        </g>
        <path d="M-24.5,-8 l2,3 l-2,3 l2,3 l-2,3 l2,3 M24.5,-8 l-2,3 l2,3 l-2,3 l2,3 l-2,3" fill="none" stroke="#a8ecc7" strokeWidth="1.2" />
        {/* label */}
        <ellipse cx="0" cy="0" rx="15" ry="7" fill="#fff3d6" stroke="#0d5c34" strokeWidth="1.6" />
        <path d="M-9,0.5 C-6,-3 -3,3 0,0 C3,-3 6,3 9,-0.5" fill="none" stroke="#22b06b" strokeWidth="2" />
        <circle cx="-9" cy="-3" r="1" fill="#ffffff" />
      </g>
    </g>
  ),

  stabilo: () => (
    <g transform="rotate(-41 60 60)" strokeLinejoin="round" strokeLinecap="round">
      <g transform="translate(60 60)">
        {/* badan */}
        <path d="M-40,-11 L16,-11 L16,11 L-40,11 Q-48,11 -48,3 L-48,-3 Q-48,-11 -40,-11 Z" fill="#ffd23d" stroke="#9a6b0a" strokeWidth="2.4" />
        <path d="M-46.6,4 Q-46,9.6 -40,9.6 L16,9.6 L16,4 Z" fill="#e0a01a" fillOpacity="0.7" />
        <path d="M-42,-7 L12,-7" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="2.6" />
        {/* jendela tinta */}
        <rect x="-26" y="-3.5" width="28" height="7" rx="3.5" fill="#fff3a6" stroke="#c48a10" strokeWidth="1.6" />
        <rect x="-24" y="-1.5" width="14" height="3" rx="1.5" fill="#ffc53d" />
        {/* ujung belakang */}
        <path d="M-40,-11 Q-48,-11 -48,-3 L-48,3 Q-48,11 -40,11 L-38,11 L-38,-11 Z" fill="#f0a81e" stroke="#9a6b0a" strokeWidth="2" />
        {/* tutup */}
        <path d="M14,-12.5 L38,-12.5 Q46,-12.5 46,-4 L46,4 Q46,12.5 38,12.5 L14,12.5 Z" fill="#ffc53d" stroke="#9a6b0a" strokeWidth="2.4" />
        <path d="M15.2,5 L38,5 Q44.6,5 44.6,4 Q44.6,11.2 38,11.2 L15.2,11.2 Z" fill="#d48f0e" fillOpacity="0.65" />
        <path d="M18,-9 L38,-9" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="2.4" />
        <path d="M18,-12.5 L18,12.5" stroke="#9a6b0a" strokeWidth="1.6" />
        {/* jepit */}
        <path d="M20,-12 L20,-17 Q20,-19 22,-19 L40,-19 Q42,-19 42,-17 L42,-12" fill="#f0a81e" stroke="#9a6b0a" strokeWidth="2.2" />
        <path d="M23,-16 L38,-16" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="1.6" />
        <circle cx="40.5" cy="-7" r="1.4" fill="#ffffff" fillOpacity="0.8" />
      </g>
    </g>
  ),

  kuas: () => (
    <g transform="rotate(-41 60 60)" strokeLinejoin="round" strokeLinecap="round">
      <g transform="translate(60 60)">
        {/* gagang */}
        <path d="M-52,-3 Q-54,0 -52,3 L-14,6 Q0,8.5 6,7.5 L6,-7.5 Q0,-8.5 -14,-6 Z" fill="#f0433b" stroke="#7a1712" strokeWidth="2.2" />
        <path d="M-52,2 L-14,4.5 Q0,7 6,6 L6,3 Q-2,4 -14,2.5 L-52,1 Z" fill="#7a1712" fillOpacity="0.35" />
        <path d="M-48,-1.8 L-16,-4 Q-6,-5 2,-5" fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.8" />
        <circle cx="-48" cy="0" r="1.6" fill="#ffffff" fillOpacity="0.5" />
        {/* cincin logam */}
        <path d="M6,-8 L24,-7 L24,7 L6,8 Z" fill="#c9d1da" stroke="#5f6b79" strokeWidth="2.2" />
        <path d="M11,-7.8 L11,7.8 M15,-7.6 L15,7.6" stroke="#8b96a3" strokeWidth="1.4" />
        <path d="M7,-5 L23,-4.5" stroke="#ffffff" strokeOpacity="0.8" strokeWidth="1.6" />
        <path d="M7,4 L23,3.6 L23,6 L7,6.8 Z" fill="#000000" fillOpacity="0.15" />
        {/* bulu */}
        <path d="M24,-7 C33,-10 42,-8 51,0 C42,8 33,10 24,7 Z" fill="#e8c98f" stroke="#8a5a2b" strokeWidth="2" />
        <path d="M27,-4 L33,-4.6 M27,1 L34,1 M27,5 L32,5.6" stroke="#b5803f" strokeWidth="1.1" />
        {/* cat biru */}
        <path d="M36,-8.6 C42,-7 47,-4 51,0 C47,4 42,7 36,8.6 Q32.5,5 36,2.5 Q32,0 35.5,-3 Q32.5,-6 36,-8.6 Z" fill="#2f7ff0" stroke="#16469c" strokeWidth="1.8" />
        <path d="M38,3 C42,4.5 45,3.5 48,1.6 C45,5 41,7 37,8 Z" fill="#16469c" fillOpacity="0.5" />
        <path d="M38,-5 C41,-4.5 44,-3 46,-1.5" fill="none" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="1.6" />
        {/* tetes cat */}
        <path d="M44,5 Q46,9 46,11.5 A2.6,2.6 0 1 1 41,11.5 Q41,9 44,5 Z" fill="#2f7ff0" stroke="#16469c" strokeWidth="1.5" />
        <circle cx="42.6" cy="11" r="0.8" fill="#ffffff" />
      </g>
    </g>
  ),

  kompas: () => {
    const c = 60
    const ticks = Array.from({ length: 32 }, (_, i) => i * 11.25)
    // Titik utama dan titik antara bintang delapan.
    const utama = [0, 90, 180, 270]
    const antara = [45, 135, 225, 315]
    const ujung = (deg: number, R: number, r0: number, terang: string, gelap: string) => {
      const tip = titik(c, c, R, deg)
      const kiri = titik(c, c, r0, deg - 45)
      const kanan = titik(c, c, r0, deg + 45)
      return (
        <g key={`${deg}-${R}`}>
          <path d={`M${c},${c} L${pt(tip)} L${pt(kiri)} Z`} fill={terang} />
          <path d={`M${c},${c} L${pt(tip)} L${pt(kanan)} Z`} fill={gelap} />
          <path d={`M${pt(kiri)} L${pt(tip)} L${pt(kanan)}`} fill="none" stroke={GARIS} strokeWidth="2" strokeLinejoin="round" />
        </g>
      )
    }
    return (
      <g strokeLinecap="round">
        {/* cincin luar */}
        <circle cx={c} cy={c} r="46" fill="#d9b679" />
        <circle cx={c - 1.2} cy={c - 1.2} r="44.4" fill="#f6e7c4" />
        <circle cx={c} cy={c} r="46" fill="none" stroke="#6b4b26" strokeWidth="3" />
        <path d="M22,42 A41,41 0 0 1 42,22" fill="none" stroke="#ffffff" strokeOpacity="0.65" strokeWidth="3" />
        {/* muka */}
        <circle cx={c} cy={c} r="37" fill="#e6d1a2" />
        <circle cx={c + 1} cy={c + 1} r="36" fill="#fdf6e3" />
        <circle cx={c} cy={c} r="37" fill="none" stroke="#6b4b26" strokeWidth="2" />
        <circle cx={c} cy={c} r="22" fill="none" stroke="#c9a66b" strokeWidth="1.2" strokeDasharray="2 3" />
        {/* garis skala */}
        {ticks.map((d) => {
          const panjang = d % 90 === 0 ? 6.5 : d % 45 === 0 ? 5 : 3.2
          const a = titik(c, c, 38.6, d)
          const b = titik(c, c, 38.6 + panjang, d)
          return (
            <path
              key={d}
              d={`M${pt(a)} L${pt(b)}`}
              stroke={d === 0 ? '#c22a24' : '#6b4b26'}
              strokeWidth={d % 45 === 0 ? 2.4 : 1.5}
            />
          )
        })}
        {/* bintang */}
        {antara.map((d) => ujung(d, 26, 6, '#c08a4a', '#8b5e2f'))}
        {utama.map((d) =>
          d === 0 ? ujung(d, 35, 8, '#ff5a4f', '#c22a24') : ujung(d, 35, 8, '#fbeacb', '#b88446'),
        )}
        <path d="M58,52 L58.8,30" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.6" />
        {/* poros */}
        <circle cx={c} cy={c} r="6" fill="#ffc53d" stroke={GARIS} strokeWidth="2" />
        <circle cx={c + 1} cy={c + 1} r="2.2" fill="#a86d0c" />
        <circle cx={c - 2} cy={c - 2} r="1.3" fill="#ffffff" />
      </g>
    )
  },

  bintang: () => {
    const c: [number, number] = [60, 63]
    const R = 42
    const r = 21
    const luar = [0, 72, 144, 216, 288].map((d) => titik(c[0], c[1], R, d))
    const dalam = [36, 108, 180, 252, 324].map((d) => titik(c[0], c[1], r, d))
    const d = luar.map((p, i) => `${i === 0 ? 'M' : 'L'}${pt(p)} L${pt(dalam[i])}`).join(' ') + ' Z'
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        <path d={d} fill="#b57a0a" stroke="#b57a0a" strokeWidth="13" />
        <path d={d} fill="#ffc53d" stroke="#ffc53d" strokeWidth="7.5" />
        {/* sisi gelap tiap ujung */}
        {luar.map((p, i) => (
          <path key={i} d={`M${pt(c)} L${pt(p)} L${pt(dalam[i])} Z`} fill="#f0a020" fillOpacity={i === 1 || i === 2 ? 0.95 : 0.7} />
        ))}
        <path d={`M${pt(c)} L${pt(luar[2])} L${pt(dalam[2])} L${pt(luar[3])} Z`} fill="#d98a0c" fillOpacity="0.35" />
        {/* sorot */}
        <path d="M52,43 L58,29" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="4.5" fill="none" />
        <path d="M28,51.5 L41,49.5" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="3.5" />
        <circle cx="58.5" cy="22" r="2.4" fill="#ffffff" fillOpacity="0.9" />
        {/* kilau kecil */}
        <path d="M86,22 L88,28 L94,30 L88,32 L86,38 L84,32 L78,30 L84,28 Z" fill="#fff6cf" stroke="#d9940c" strokeWidth="1.6" />
        <circle cx="72" cy="74" r="1.6" fill="#ffffff" fillOpacity="0.55" />
      </g>
    )
  },
}
