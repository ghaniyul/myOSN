import type { ReactElement } from 'react'

/** Titik bintang bersudut 5, untuk atribut points. */
function bintang(cx: number, cy: number, R: number, r: number, putar = 0): string {
  const titik: string[] = []
  for (let i = 0; i < 10; i++) {
    const a = ((-90 + putar + i * 36) * Math.PI) / 180
    const jari = i % 2 === 0 ? R : r
    titik.push(`${(cx + jari * Math.cos(a)).toFixed(2)},${(cy + jari * Math.sin(a)).toFixed(2)}`)
  }
  return titik.join(' ')
}

const GARIS = '#3b2a1a'

/* Pita pelangi prisma: warna dan batas y di ujung kanan. */
const PELANGI = ['#f0433b', '#ff7a1a', '#ffc53d', '#22b06b', '#2f7ff0', '#8e5cf6']
const BATAS_Y = [36, 46.5, 57, 67.5, 78, 88.5, 99]

/* Sayap kanan kupu-kupu; sisi kiri adalah cerminannya. */
function sayap(k: string): ReactElement {
  return (
    <g key={k} strokeLinejoin="round" strokeLinecap="round">
      {/* sayap bawah */}
      <path d="M61,62 C80,60 97,70 93,86 C90,99 74,98 66,86 C62,80 61,72 61,62 Z" fill="#12b3a3" stroke="#0b6f66" strokeWidth={2.5} />
      <path d="M64,66 C78,66 88,74 86,84 C84,91 75,90 70,83 C66,78 64,72 64,66 Z" fill="#ffc53d" />
      <path d="M93,86 C90,99 74,98 66,86 C74,92 86,93 93,86 Z" fill="#000" fillOpacity={0.16} />
      <circle cx={78} cy={80} r={5} fill="#ff5c9d" stroke="#b8326a" strokeWidth={1.5} />
      <circle cx={76.5} cy={78.5} r={1.6} fill="#fff" fillOpacity={0.7} />
      <circle cx={90} cy={78} r={1.8} fill="#fff" />
      <circle cx={85} cy={92} r={1.6} fill="#fff" />
      {/* sayap atas */}
      <path d="M61,58 C64,36 80,20 96,20 C107,20 108,34 102,44 C95,56 78,62 61,62 Z" fill="#8e5cf6" stroke="#5a32b0" strokeWidth={2.5} />
      <path d="M64,56 C67,40 78,30 89,30 C97,31 97,40 93,46 C87,54 76,57 64,58 Z" fill="#ff5c9d" />
      <path d="M102,44 C95,56 78,62 61,62 C76,56 92,52 102,44 Z" fill="#000" fillOpacity={0.16} />
      <circle cx={82} cy={43} r={6.5} fill="#ffc53d" stroke="#c98a12" strokeWidth={1.5} />
      <circle cx={82} cy={43} r={2.6} fill="#1f2a44" />
      <circle cx={80} cy={41} r={1.8} fill="#fff" fillOpacity={0.75} />
      <circle cx={97} cy={26} r={2} fill="#fff" />
      <circle cx={102.5} cy={34} r={1.8} fill="#fff" />
      <circle cx={99} cy={43} r={1.6} fill="#fff" />
      <path d="M67,40 C71,31 79,25 88,24" fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={3} />
    </g>
  )
}

/** Seni stiker bab 7 sampai 12, viewBox 0 0 120 120. */
export const SENI_B: Record<number, () => ReactElement> = {
  /* 7. Optika: prisma kaca memecah sinar putih jadi pelangi */
  7: () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* kipas pelangi */}
      {PELANGI.map((w, i) => (
        <polygon key={w} points={`62,62 106,${BATAS_Y[i]} 106,${BATAS_Y[i + 1]}`} fill={w} stroke={w} strokeWidth={1} />
      ))}
      {PELANGI.map((w, i) => (
        <line key={`k${w}`} x1={76} y1={62} x2={104} y2={(BATAS_Y[i] + BATAS_Y[i + 1]) / 2 - 2} stroke="#fff" strokeOpacity={0.4} strokeWidth={1.8} />
      ))}
      <polygon points={`62,62 106,${BATAS_Y[0]} 106,${BATAS_Y[6]}`} fill="none" stroke={GARIS} strokeWidth={2.5} />
      {/* sinar putih masuk */}
      <polygon points="24,28 18,36 40,58.5 52,42.5" fill="#fff3b8" stroke="#e0a83a" strokeWidth={2.5} />
      <polygon points="23,31 21,34 40,53 46,45" fill="#fff" />
      {/* kilau sumber cahaya */}
      <polygon points="22,21 24.6,28.4 32,31 24.6,33.6 22,41 19.4,33.6 12.5,31 19.4,28.4" fill="#ffe27a" stroke="#d08a12" strokeWidth={2.5} />
      <polygon points="22,25 23.2,29.8 22,31 20.8,29.8" fill="#fff" fillOpacity={0.85} />
      {/* prisma: tiga sisi kaca */}
      <polygon points="52,14 18,98 55,72" fill="#d6f6f2" fillOpacity={0.93} />
      <polygon points="52,14 55,72 90,98" fill="#86d7cf" fillOpacity={0.93} />
      <polygon points="18,98 55,72 90,98" fill="#ade6df" fillOpacity={0.93} />
      {/* cahaya di dalam kaca */}
      <polygon points="38,46 68,58 68,66" fill="#fff" fillOpacity={0.6} />
      <path d="M50,23 L25,88" stroke="#fff" strokeOpacity={0.75} strokeWidth={4} />
      <path d="M55,79 L82,95" stroke="#fff" strokeOpacity={0.45} strokeWidth={2.2} />
      <path d="M60,30 L82,86" stroke="#000" strokeOpacity={0.08} strokeWidth={6} />
      <path d="M52,14 L55,72 M18,98 L55,72 L90,98" fill="none" stroke="#2a7f86" strokeOpacity={0.55} strokeWidth={1.6} />
      <polygon points="52,14 18,98 90,98" fill="none" stroke="#1f6d73" strokeWidth={3} />
      <circle cx={46} cy={32} r={2.4} fill="#fff" />
      <circle cx={43} cy={40} r={1.3} fill="#fff" />
    </g>
  ),

  /* 8. Listrik dan Magnet: magnet ladam merah perak dengan percikan */
  8: () => (
    <g transform="rotate(-12 60 60)" strokeLinejoin="round" strokeLinecap="round">
      {/* percikan listrik di antara kutub */}
      <polyline points="42,25 50,17 56,27 63,15 70,26 78,19" fill="none" stroke="#b7791f" strokeWidth={10} />
      <polyline points="42,25 50,17 56,27 63,15 70,26 78,19" fill="none" stroke="#ffc53d" strokeWidth={5.5} />
      <polyline points="44,24 50,18.5 55,25" fill="none" stroke="#fff6cf" strokeWidth={2} />
      {/* badan ladam */}
      <path d="M24,26 L24,62 A36,36 0 0 0 96,62 L96,26 L76,26 L76,62 A16,16 0 0 1 44,62 L44,26 Z" fill="#f0433b" />
      <path d="M91,36 L91,62 A31,31 0 0 1 72,90.6" fill="none" stroke="#000" strokeOpacity={0.16} strokeWidth={8} />
      <path d="M41,42 L41,62 A19,19 0 0 0 50,78" fill="none" stroke="#000" strokeOpacity={0.13} strokeWidth={4} />
      <path d="M29,40 L29,62 A31,31 0 0 0 46,89" fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={4} />
      <circle cx={34} cy={86} r={1.8} fill="#fff" fillOpacity={0.7} />
      <path d="M24,26 L24,62 A36,36 0 0 0 96,62 L96,26 L76,26 L76,62 A16,16 0 0 1 44,62 L44,26 Z" fill="none" stroke="#9e1f1a" strokeWidth={3} />
      {/* kutub perak */}
      <rect x={24} y={22} width={20} height={17} rx={2} fill="#dfe4ec" stroke="#5b6577" strokeWidth={2.5} />
      <rect x={76} y={22} width={20} height={17} rx={2} fill="#dfe4ec" stroke="#5b6577" strokeWidth={2.5} />
      <rect x={37} y={23.5} width={5.5} height={14} fill="#000" fillOpacity={0.14} />
      <rect x={89} y={23.5} width={5.5} height={14} fill="#000" fillOpacity={0.14} />
      <rect x={27} y={24.5} width={3.5} height={12} rx={1.5} fill="#fff" fillOpacity={0.8} />
      <rect x={79} y={24.5} width={3.5} height={12} rx={1.5} fill="#fff" fillOpacity={0.8} />
      {/* percikan kecil */}
      <path d="M34,16 L30,8" stroke="#b7791f" strokeWidth={6} />
      <path d="M34,16 L30,8" stroke="#ffc53d" strokeWidth={2.5} />
      <path d="M86,16 L91,8" stroke="#b7791f" strokeWidth={6} />
      <path d="M86,16 L91,8" stroke="#ffc53d" strokeWidth={2.5} />
    </g>
  ),

  /* 9. Antariksa: planet bercincin, bulan kecil, dua bintang */
  9: () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g transform="rotate(-18 60 62)">
        {/* cincin belakang */}
        <ellipse cx={60} cy={62} rx={40} ry={12} fill="none" stroke="#8a4a1f" strokeWidth={13.5} />
        <ellipse cx={60} cy={62} rx={40} ry={12} fill="none" stroke="#ffcf9e" strokeWidth={9} />
        <ellipse cx={60} cy={62} rx={40} ry={12} fill="none" stroke="#d9824a" strokeWidth={1.8} />
        {/* bola planet */}
        <g transform="translate(60 62) scale(1.1) translate(-60 -62)">
        <circle cx={60} cy={62} r={27} fill="#ffb27a" />
        <path d="M38.25,46 A27,27 0 0 0 34.54,53 L85.46,53 A27,27 0 0 0 81.75,46 Z" fill="#ffdcb4" />
        <path d="M33.07,60 A27,27 0 0 0 33.3,66 L86.7,66 A27,27 0 0 0 86.93,60 Z" fill="#f0874a" />
        <path d="M34.92,72 A27,27 0 0 0 39.02,79 L80.98,79 A27,27 0 0 0 85.08,72 Z" fill="#e46c3a" />
        <path d="M77.36,41.32 A27,27 0 0 1 42.64,82.68 A32,32 0 0 0 77.36,41.32 Z" fill="#000" fillOpacity={0.15} />
        <ellipse cx={49} cy={48} rx={8} ry={4.5} transform="rotate(-30 49 48)" fill="#fff" fillOpacity={0.5} />
        <circle cx={41} cy={56} r={1.8} fill="#fff" fillOpacity={0.7} />
        <circle cx={60} cy={62} r={27} fill="none" stroke="#9a4a1c" strokeWidth={2.3} />
        </g>
        {/* cincin depan */}
        <path d="M20,62 A40,12 0 0 0 100,62" fill="none" stroke="#8a4a1f" strokeWidth={13.5} />
        <path d="M20,62 A40,12 0 0 0 100,62" fill="none" stroke="#ffcf9e" strokeWidth={9} />
        <path d="M20,62 A40,12 0 0 0 100,62" fill="none" stroke="#d9824a" strokeWidth={1.8} />
        <path d="M28,70 A40,12 0 0 0 50,76" fill="none" stroke="#fff" strokeOpacity={0.65} strokeWidth={2.2} />
      </g>
      {/* bulan */}
      <circle cx={88} cy={34} r={9} fill="#cfc8ee" stroke="#6a5aa8" strokeWidth={2.5} />
      <path d="M94,28 A9,9 0 0 1 84,42.5 A10,10 0 0 0 94,28 Z" fill="#000" fillOpacity={0.15} />
      <circle cx={85} cy={32} r={2.2} fill="#a99fd8" />
      <circle cx={91} cy={37} r={1.6} fill="#a99fd8" />
      <circle cx={84.5} cy={30} r={1.1} fill="#fff" fillOpacity={0.8} />
      {/* bintang */}
      <polygon points={bintang(29, 34, 10, 4.6, -8)} fill="#ffc53d" stroke="#c98a12" strokeWidth={2.5} />
      <circle cx={27} cy={31} r={1.6} fill="#fff" fillOpacity={0.8} />
      <polygon points={bintang(88, 88, 7.5, 3.5, 10)} fill="#ffc53d" stroke="#c98a12" strokeWidth={2.2} />
    </g>
  ),

  /* 10. Makhluk Hidup: kepik di atas daun besar */
  10: () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* tangkai dan daun */}
      <path d="M26,94 L17,104" stroke="#6b4b26" strokeWidth={5} />
      <path d="M24,96 C16,62 46,22 104,16 C104,62 72,100 24,96 Z" fill="#22b06b" />
      <path d="M24,96 C60,92 92,60 104,16 C104,62 72,100 24,96 Z" fill="#0f7a47" fillOpacity={0.45} />
      <path d="M30,80 C30,58 52,32 86,24" fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={4} />
      <path d="M26,94 C46,76 72,48 100,20" fill="none" stroke="#bff0cf" strokeWidth={2.5} />
      <path d="M40,80 L36,62 M52,68 L50,48 M66,54 L66,36 M80,40 L82,28 M44,76 L62,78 M58,62 L78,64 M72,48 L90,48" fill="none" stroke="#bff0cf" strokeOpacity={0.75} strokeWidth={1.8} />
      <path d="M24,96 C16,62 46,22 104,16 C104,62 72,100 24,96 Z" fill="none" stroke="#0d5e37" strokeWidth={3} />
      {/* kepik */}
      <g transform="translate(62 60) rotate(40)">
        <path d="M-17,-6 L-25,-10 M-19,6 L-27,6 M-15,16 L-22,22 M17,-6 L25,-10 M19,6 L27,6 M15,16 L22,22" stroke="#1f2a44" strokeWidth={3.5} />
        <path d="M-5,-29 C-8,-36 -12,-38 -15,-38 M5,-29 C8,-36 12,-38 15,-38" fill="none" stroke="#1f2a44" strokeWidth={2.5} />
        <circle cx={-15} cy={-38} r={3} fill="#1f2a44" />
        <circle cx={15} cy={-38} r={3} fill="#1f2a44" />
        <circle cx={0} cy={-20} r={12} fill="#1f2a44" />
        <ellipse cx={0} cy={3} rx={20} ry={22} fill="#f0433b" />
        <path d="M0,-19 A20,22 0 0 1 0,25 Z" fill="#000" fillOpacity={0.14} />
        <circle cx={-9} cy={-5} r={4.2} fill="#1f2a44" />
        <circle cx={9} cy={-5} r={4.2} fill="#1f2a44" />
        <circle cx={-12} cy={9} r={3.6} fill="#1f2a44" />
        <circle cx={12} cy={9} r={3.6} fill="#1f2a44" />
        <circle cx={-6} cy={18} r={3} fill="#1f2a44" />
        <circle cx={6} cy={18} r={3} fill="#1f2a44" />
        <ellipse cx={-9} cy={-11} rx={5} ry={3} transform="rotate(-30 -9 -11)" fill="#fff" fillOpacity={0.55} />
        <circle cx={-15} cy={-2} r={1.4} fill="#fff" fillOpacity={0.7} />
        <path d="M0,-19 L0,25" stroke="#1f2a44" strokeWidth={2} />
        <ellipse cx={0} cy={3} rx={20} ry={22} fill="none" stroke="#9e1f1a" strokeWidth={2.5} />
        <circle cx={-5} cy={-25} r={3.6} fill="#fff" />
        <circle cx={5} cy={-25} r={3.6} fill="#fff" />
        <circle cx={-5} cy={-26} r={1.8} fill="#1f2a44" />
        <circle cx={5} cy={-26} r={1.8} fill="#1f2a44" />
      </g>
      <circle cx={88} cy={70} r={2.2} fill="#dff7ff" fillOpacity={0.9} />
    </g>
  ),

  /* 11. Klasifikasi: kupu-kupu bersayap motif */
  11: () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {sayap('kanan')}
      <g transform="matrix(-1 0 0 1 120 0)">{sayap('kiri')}</g>
      {/* antena */}
      <path d="M58,36 C54,26 48,20 42,20 M62,36 C66,26 72,20 78,20" fill="none" stroke="#1f2a44" strokeWidth={2.5} />
      <circle cx={42} cy={20} r={3.2} fill="#1f2a44" />
      <circle cx={78} cy={20} r={3.2} fill="#1f2a44" />
      {/* badan */}
      <ellipse cx={60} cy={68} rx={5} ry={22} fill="#1f2a44" />
      <path d="M56,56 L64,56 M55.5,64 L64.5,64 M55.5,72 L64.5,72 M56,80 L64,80" stroke="#3a4a70" strokeWidth={1.8} />
      <circle cx={60} cy={40} r={6.5} fill="#1f2a44" />
      <path d="M58,50 L58,82" stroke="#fff" strokeOpacity={0.35} strokeWidth={2} />
      <circle cx={58} cy={38} r={1.6} fill="#fff" fillOpacity={0.8} />
    </g>
  ),

  /* 12. Sel dan Organ: mikroskop dengan preparat bercahaya */
  12: () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* lengan */}
      <path d="M62,90 L82,90 C94,72 96,48 84,30 L66,34 L68,46 C78,58 76,74 62,90 Z" fill="#12b3a3" />
      <path d="M82,90 C94,72 96,48 84,30 L80,32 C88,50 86,72 74,90 Z" fill="#000" fillOpacity={0.16} />
      <path d="M71,40 C79,50 80,64 74,76" fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={3} />
      <path d="M62,90 L82,90 C94,72 96,48 84,30 L66,34 L68,46 C78,58 76,74 62,90 Z" fill="none" stroke="#0b6f66" strokeWidth={2.5} />
      {/* tabung lensa */}
      <g transform="rotate(-25 54 40)">
        <rect x={47} y={22} width={14} height={32} rx={2} fill="#dfe4ec" stroke="#5b6577" strokeWidth={2.5} />
        <rect x={55} y={24} width={4.5} height={28} fill="#000" fillOpacity={0.14} />
        <rect x={49.5} y={24} width={3} height={28} rx={1.5} fill="#fff" fillOpacity={0.8} />
        <rect x={45} y={36} width={18} height={6} rx={2} fill="#1f2a44" />
        <rect x={44} y={12} width={20} height={11} rx={3} fill="#1f2a44" stroke="#111827" strokeWidth={2} />
        <rect x={47} y={14} width={4} height={7} rx={1.5} fill="#fff" fillOpacity={0.35} />
        <rect x={50} y={53} width={8} height={9} rx={1.5} fill="#b9c1cd" stroke="#5b6577" strokeWidth={2} />
      </g>
      {/* cahaya preparat */}
      <path d="M36,64 L28,58 M68,64 L76,58 M40,60 L36,52" stroke="#e0a21a" strokeWidth={5.5} />
      <path d="M36,64 L28,58 M68,64 L76,58 M40,60 L36,52" stroke="#ffd84d" strokeWidth={2.5} />
      <ellipse cx={52} cy={69} rx={21} ry={10} fill="#ffd84d" fillOpacity={0.55} />
      <ellipse cx={52} cy={69} rx={14} ry={6.5} fill="#fff3b0" fillOpacity={0.95} />
      {/* meja */}
      <rect x={30} y={72} width={52} height={7} rx={2.5} fill="#1f2a44" stroke="#111827" strokeWidth={2} />
      <rect x={33} y={73.5} width={30} height={2} rx={1} fill="#fff" fillOpacity={0.3} />
      <rect x={40} y={68} width={24} height={5} rx={1} fill="#c9f3ff" stroke="#2f7ff0" strokeWidth={1.8} />
      <circle cx={52} cy={70.5} r={2} fill="#ff5c9d" />
      {/* kenop */}
      <circle cx={86} cy={60} r={7} fill="#1f2a44" stroke="#111827" strokeWidth={2} />
      <circle cx={86} cy={60} r={3} fill="#dfe4ec" />
      <circle cx={84} cy={57.5} r={1.4} fill="#fff" fillOpacity={0.6} />
      {/* kaki */}
      <rect x={28} y={88} width={66} height={14} rx={6} fill="#1f2a44" />
      <rect x={30} y={96} width={62} height={5} rx={2.5} fill="#000" fillOpacity={0.25} />
      <rect x={33} y={90} width={40} height={3} rx={1.5} fill="#fff" fillOpacity={0.3} />
      <rect x={28} y={88} width={66} height={14} rx={6} fill="none" stroke="#111827" strokeWidth={2.5} />
    </g>
  ),
}
