import type { ReactElement } from 'react'

/** Seni stiker bab, viewBox 0 0 120 120. Diisi oleh penggambar. */

const RULER_TICKS = Array.from({ length: 11 }, (_, i) => i)
const DIAL_TICKS = Array.from({ length: 12 }, (_, i) => i)
const THERMO_TICKS = [-14, -20, -26, -32, -38]
const RAYS = [-180, -150, -120, -90, -60, -30, 0]

const rad = (d: number) => (d * Math.PI) / 180

/** Busur suara di sekitar titik pusat, dari -a ke +a derajat. */
const arc = (cx: number, cy: number, r: number, a: number) => {
  const x = cx + r * Math.cos(rad(a))
  const y1 = cy - r * Math.sin(rad(a))
  const y2 = cy + r * Math.sin(rad(a))
  return `M${x.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 0 1 ${x.toFixed(1)} ${y2.toFixed(1)}`
}

export const SENI_A: Record<number, () => ReactElement> = {
  // 1. Pengukuran: penggaris kayu + stopwatch
  1: () => (
    <g strokeLinejoin="round" strokeLinecap="round" transform="translate(60 62) scale(1.08) translate(-60 -62)">
      <g transform="translate(56 60) rotate(-35)">
        <rect x={-40} y={-11} width={80} height={22} rx={4} fill="#d98f16" />
        <rect x={-40} y={-11} width={80} height={17} rx={4} fill="#ffc53d" />
        <rect x={-36} y={-9} width={72} height={3.5} rx={1.75} fill="#fff" fillOpacity={0.55} />
        {/* serat kayu */}
        <path d="M-30 4 C-18 2 -6 6 6 3 C16 1 26 5 34 3" fill="none" stroke="#b97510" strokeOpacity={0.45} strokeWidth={1.2} />
        {RULER_TICKS.map((i) => (
          <line
            key={i}
            x1={-32 + i * 6.4}
            y1={-11}
            x2={-32 + i * 6.4}
            y2={i % 5 === 0 ? -1 : i % 2 === 0 ? -4 : -6}
            stroke="#7a4e10"
            strokeWidth={i % 5 === 0 ? 2.2 : 1.6}
          />
        ))}
        <circle cx={-34} cy={4} r={2.4} fill="#8a5a12" fillOpacity={0.55} />
        <rect x={-40} y={-11} width={80} height={22} rx={4} fill="none" stroke="#8a5a12" strokeWidth={2.6} />
      </g>

      {/* stopwatch */}
      <g transform="rotate(38 76 72)">
        <rect x={72.5} y={46} width={7} height={8} rx={2} fill="#9aa4b8" stroke="#4a5368" strokeWidth={2} />
        <rect x={71.5} y={46} width={9} height={3} rx={1.5} fill="#f0433b" />
      </g>
      <rect x={72} y={43} width={8} height={8} rx={2} fill="#b9c2d3" stroke="#4a5368" strokeWidth={2} />
      <rect x={68} y={38} width={16} height={6} rx={3} fill="#f0433b" stroke="#8f1f1a" strokeWidth={2} />
      <rect x={70.5} y={39.3} width={7} height={1.8} rx={0.9} fill="#fff" fillOpacity={0.6} />
      <circle cx={76} cy={72} r={21} fill="#1d5fc4" />
      <circle cx={74.8} cy={70.8} r={19.4} fill="#2f7ff0" />
      <path d="M59 66 A17.5 17.5 0 0 1 70 55" fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={3} />
      <circle cx={76} cy={72} r={14.5} fill="#ddd3bd" />
      <circle cx={75.2} cy={71.2} r={13.6} fill="#fffaf0" />
      <path d="M76 72 L76 59.5 A12.5 12.5 0 0 1 85.6 64 Z" fill="#ff5c9d" fillOpacity={0.35} />
      {DIAL_TICKS.map((i) => {
        const a = rad(i * 30)
        const r1 = i % 3 === 0 ? 10 : 11.5
        return (
          <line
            key={i}
            x1={76 + r1 * Math.sin(a)}
            y1={72 - r1 * Math.cos(a)}
            x2={76 + 13 * Math.sin(a)}
            y2={72 - 13 * Math.cos(a)}
            stroke="#1f2a44"
            strokeWidth={i % 3 === 0 ? 2 : 1.2}
          />
        )
      })}
      <line x1={76} y1={72} x2={85} y2={64.4} stroke="#f0433b" strokeWidth={2.6} />
      <line x1={76} y1={72} x2={72.5} y2={75} stroke="#f0433b" strokeWidth={2.6} />
      <circle cx={76} cy={72} r={2.4} fill="#1f2a44" />
      <circle cx={76} cy={72} r={14.5} fill="none" stroke="#1d4fa8" strokeWidth={1.6} />
      <circle cx={76} cy={72} r={21} fill="none" stroke="#173f85" strokeWidth={2.6} />
      <circle cx={63.5} cy={63} r={1.8} fill="#fff" fillOpacity={0.85} />
    </g>
  ),

  // 2. Zat dan Kalor: labu Erlenmeyer + termometer
  2: () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* uap */}
      <path d="M57 28 C51 23 63 19 57 14" fill="none" stroke="#a48be6" strokeWidth={6.5} />
      <path d="M57 28 C51 23 63 19 57 14" fill="none" stroke="#e4dbff" strokeWidth={3.5} />
      <path d="M66 27 C72 22 61 19 67 14" fill="none" stroke="#a48be6" strokeWidth={6.5} />
      <path d="M66 27 C72 22 61 19 67 14" fill="none" stroke="#e4dbff" strokeWidth={3.5} />

      {/* kaca */}
      <path d="M53 34 L53 54 L30 92 Q26 101 36 101 L86 101 Q96 101 92 92 L69 54 L69 34 Z" fill="#e6f6fb" />
      <path d="M64 34 L69 34 L69 54 L92 92 Q96 101 86 101 L80 101 Q89 98 86 91 L64 56 Z" fill="#1f2a44" fillOpacity={0.09} />
      {/* cairan ungu */}
      <path d="M44 70 Q52 66 61 70 T78 70 L90 92 Q93 99 86 99 L36 99 Q29 99 32 92 Z" fill="#8e5cf6" />
      <path d="M78 70 L90 92 Q93 99 86 99 L72 99 Q86 92 78 70 Z" fill="#6a3fd0" />
      <path d="M33 93 Q60 97 89 93 L90 95 Q93 99 86 99 L36 99 Q30 99 33 93 Z" fill="#5a32b8" fillOpacity={0.6} />
      <path d="M45 70 Q52 66.5 61 70 T77 70" fill="none" stroke="#c7b0ff" strokeWidth={2.2} />
      <circle cx={48} cy={88} r={3.2} fill="#fff" fillOpacity={0.55} />
      <circle cx={57} cy={80} r={2.2} fill="#fff" fillOpacity={0.55} />
      <circle cx={66} cy={89} r={2.6} fill="#fff" fillOpacity={0.5} />
      <circle cx={72} cy={80} r={1.6} fill="#fff" fillOpacity={0.55} />
      <circle cx={53} cy={93} r={1.4} fill="#fff" fillOpacity={0.5} />
      {/* gelembung naik */}
      <circle cx={57} cy={63} r={2.8} fill="#d9c9ff" stroke="#8e5cf6" strokeWidth={1.2} />
      <circle cx={64} cy={57} r={2.1} fill="#d9c9ff" stroke="#8e5cf6" strokeWidth={1.2} />
      <circle cx={60} cy={47} r={1.7} fill="#d9c9ff" stroke="#8e5cf6" strokeWidth={1.1} />
      {/* kilap kaca */}
      <path d="M57.5 38 L57.5 55 L40 85" fill="none" stroke="#fff" strokeOpacity={0.85} strokeWidth={3.4} />
      <circle cx={37} cy={91} r={1.7} fill="#fff" fillOpacity={0.85} />
      <line x1={80} y1={78} x2={84} y2={78} stroke="#3d5a80" strokeOpacity={0.5} strokeWidth={1.4} />
      <line x1={83} y1={84} x2={87} y2={84} stroke="#3d5a80" strokeOpacity={0.5} strokeWidth={1.4} />
      <path d="M53 34 L53 54 L30 92 Q26 101 36 101 L86 101 Q96 101 92 92 L69 54 L69 34" fill="none" stroke="#3d5a80" strokeWidth={2.8} />
      {/* bibir labu */}
      <rect x={49} y={28} width={24} height={8} rx={3} fill="#cfeaf2" stroke="#3d5a80" strokeWidth={2.6} />
      <rect x={52} y={29.8} width={10} height={2} rx={1} fill="#fff" fillOpacity={0.8} />

      {/* termometer bersandar */}
      <g transform="translate(22 95) rotate(33)">
        <line x1={0} y1={-4} x2={0} y2={-46} stroke="#7a2a24" strokeWidth={11} />
        <line x1={0} y1={-4} x2={0} y2={-46} stroke="#fdfbf7" strokeWidth={7.2} />
        <line x1={2} y1={-6} x2={2} y2={-45} stroke="#1f2a44" strokeOpacity={0.12} strokeWidth={2} />
        {THERMO_TICKS.map((y) => (
          <line key={y} x1={-2.6} y1={y} x2={-1.2} y2={y} stroke="#9b5a52" strokeWidth={1.1} />
        ))}
        <line x1={0} y1={-2} x2={0} y2={-30} stroke="#f0433b" strokeWidth={3.4} />
        <circle cx={0} cy={0} r={7.6} fill="#7a2a24" />
        <circle cx={0} cy={0} r={6} fill="#f0433b" />
        <circle cx={1.4} cy={1.4} r={3.6} fill="#c62d26" fillOpacity={0.7} />
        <circle cx={-2} cy={-2} r={1.8} fill="#fff" fillOpacity={0.8} />
      </g>
    </g>
  ),

  // 3. Energi: bola lampu menyala + petir kecil
  3: () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <circle cx={60} cy={50} r={31} fill="#fff1b8" />
      <circle cx={60} cy={50} r={27} fill="#ffe58a" />
      {RAYS.map((a) => {
        const c = Math.cos(rad(a))
        const s = Math.sin(rad(a))
        return (
          <g key={a}>
            <line x1={60 + 30 * c} y1={50 + 30 * s} x2={60 + 37 * c} y2={50 + 37 * s} stroke="#d9600f" strokeWidth={7.5} />
            <line x1={60 + 30 * c} y1={50 + 30 * s} x2={60 + 37 * c} y2={50 + 37 * s} stroke="#ffa733" strokeWidth={4.4} />
          </g>
        )
      })}

      {/* petir */}
      <path d="M90 60 L77 81 L86 81 L79 99 L99 73 L89 73 L96 60 Z" fill="#ffc53d" />
      <path d="M86 81 L79 99 L99 73 L94 73 L83 90 Z" fill="#f29a18" />
      <path d="M90.5 62 L81 78" fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth={2} />
      <path d="M90 60 L77 81 L86 81 L79 99 L99 73 L89 73 L96 60 Z" fill="none" stroke="#b8400c" strokeWidth={2.4} />

      {/* fitting ulir */}
      <g stroke="#4a5368" strokeWidth={2}>
        <rect x={47} y={84} width={26} height={6} rx={3} fill="#c4ccda" />
        <rect x={47} y={78} width={26} height={6} rx={3} fill="#9aa4b8" />
        <rect x={47} y={90} width={26} height={6} rx={3} fill="#9aa4b8" />
        <path d="M53 96 L67 96 L64 101 Q60 103 56 101 Z" fill="#1f2a44" />
        <rect x={45} y={72} width={30} height={7} rx={2.5} fill="#d5dbe6" />
      </g>
      <rect x={66} y={73} width={7} height={22} rx={2} fill="#1f2a44" fillOpacity={0.15} />
      <rect x={49} y={73.6} width={10} height={2} rx={1} fill="#fff" fillOpacity={0.8} />
      <rect x={50} y={85.4} width={6} height={1.6} rx={0.8} fill="#fff" fillOpacity={0.7} />

      {/* kaca lampu */}
      <path d="M48 73 C48 65 36 60 36 48 C36 35 47 25 60 25 C73 25 84 35 84 48 C84 60 72 65 72 73 Z" fill="#ffd23f" />
      <path d="M66 26 C77 29 84 38 84 48 C84 60 72 65 72 73 L64 73 C66 65 78 58 78 47 C78 38 73 30 66 26 Z" fill="#f5a623" />
      <circle cx={58} cy={47} r={14} fill="#fff6c2" fillOpacity={0.75} />
      <line x1={54} y1={72} x2={55} y2={55} stroke="#8a6a3a" strokeWidth={2} />
      <line x1={66} y1={72} x2={65} y2={55} stroke="#8a6a3a" strokeWidth={2} />
      <path d="M55 55 C55 46 58.5 46 58.5 52 C58.5 46 61.5 46 61.5 52 C61.5 46 65 46 65 55" fill="none" stroke="#fff" strokeOpacity={0.7} strokeWidth={5.5} />
      <path d="M55 55 C55 46 58.5 46 58.5 52 C58.5 46 61.5 46 61.5 52 C61.5 46 65 46 65 55" fill="none" stroke="#ff7a1a" strokeWidth={2.4} />
      <path d="M43 46 C43 37 49 31.5 56 30.5" fill="none" stroke="#fff" strokeOpacity={0.8} strokeWidth={4} />
      <circle cx={44} cy={53} r={2} fill="#fff" fillOpacity={0.8} />
      <path d="M48 73 C48 65 36 60 36 48 C36 35 47 25 60 25 C73 25 84 35 84 48 C84 60 72 65 72 73" fill="none" stroke="#b9770e" strokeWidth={2.8} />
    </g>
  ),

  // 4. Gerak dan Gaya: roket meluncur diagonal + asap
  4: () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* garis laju */}
      <line x1={56} y1={34} x2={46} y2={44} stroke="#0b7f74" strokeWidth={6.5} />
      <line x1={56} y1={34} x2={46} y2={44} stroke="#12b3a3" strokeWidth={3.6} />
      <line x1={93} y1={53} x2={85} y2={61} stroke="#0b7f74" strokeWidth={6.5} />
      <line x1={93} y1={53} x2={85} y2={61} stroke="#12b3a3" strokeWidth={3.6} />

      {/* asap */}
      <g stroke="#8f86a3" strokeWidth={5}>
        <circle cx={43} cy={84} r={11} />
        <circle cx={31} cy={93} r={9} />
        <circle cx={21} cy={99} r={6} />
        <circle cx={49} cy={93} r={6.5} />
        <circle cx={34} cy={80} r={6} />
      </g>
      <g fill="#d9d2e6">
        <circle cx={43} cy={84} r={11} />
        <circle cx={31} cy={93} r={9} />
        <circle cx={21} cy={99} r={6} />
        <circle cx={49} cy={93} r={6.5} />
        <circle cx={34} cy={80} r={6} />
      </g>
      <g fill="#f6f2fb">
        <circle cx={41.5} cy={82.5} r={9} />
        <circle cx={29.8} cy={91.8} r={7.2} />
        <circle cx={20.2} cy={98.2} r={4.5} />
        <circle cx={48} cy={92} r={5} />
        <circle cx={33} cy={79} r={4.6} />
      </g>
      <circle cx={38} cy={79} r={2.4} fill="#fff" />
      <circle cx={27} cy={89} r={1.8} fill="#fff" />

      <g transform="translate(70 48) rotate(45)">
        {/* api */}
        <path d="M-9 26 Q-11 38 0 50 Q11 38 9 26 Z" fill="#ff7a1a" stroke="#c94a0a" strokeWidth={2.2} />
        <path d="M-5 26 Q-6 35 0 43 Q6 35 5 26 Z" fill="#ffc53d" />
        <path d="M-2 26 Q-2.5 31 0 35 Q2.5 31 2 26 Z" fill="#fff6c2" />
        {/* sirip */}
        <path d="M-13 4 L-24 20 L-24 28 L-13 22 Z" fill="#f0433b" stroke="#8f1f1a" strokeWidth={2.4} />
        <path d="M13 4 L24 20 L24 28 L13 22 Z" fill="#c62d26" stroke="#8f1f1a" strokeWidth={2.4} />
        <rect x={-9} y={21} width={18} height={6} rx={2} fill="#5d6780" stroke="#2b3245" strokeWidth={2.2} />
        {/* badan */}
        <path d="M0 -34 C10 -26 14 -12 14 4 L14 22 L-14 22 L-14 4 C-14 -12 -10 -26 0 -34 Z" fill="#f7f1e6" />
        <path d="M5 -29 C11 -20 14 -8 14 4 L14 22 L6 22 L6 4 C6 -10 6 -20 5 -29 Z" fill="#1f2a44" fillOpacity={0.13} />
        <path d="M0 -34 C6 -29 9.5 -23 11.5 -16 L-11.5 -16 C-9.5 -23 -6 -29 0 -34 Z" fill="#f0433b" />
        <path d="M5 -29 C8 -25 10 -21 11.5 -16 L6 -16 C6 -21 5.6 -25 5 -29 Z" fill="#8f1f1a" fillOpacity={0.35} />
        <rect x={-14} y={11} width={28} height={5} fill="#2f7ff0" />
        <rect x={6} y={11} width={8} height={5} fill="#1f2a44" fillOpacity={0.2} />
        <rect x={-10.5} y={-12} width={3.6} height={30} rx={1.8} fill="#fff" fillOpacity={0.85} />
        <path d="M-5 -27 C-3 -29 -1.5 -30.5 0 -31" fill="none" stroke="#fff" strokeOpacity={0.7} strokeWidth={2} />
        {/* jendela */}
        <circle cx={0} cy={-3} r={7.6} fill="#9aa4b8" stroke="#3b4458" strokeWidth={2} />
        <circle cx={0} cy={-3} r={5.2} fill="#2f7ff0" />
        <path d="M1 2.2 A5.2 5.2 0 0 0 5.2 -3 L3 -3 A3 3 0 0 1 1 0 Z" fill="#1d4fa8" />
        <circle cx={-1.8} cy={-4.8} r={1.7} fill="#fff" fillOpacity={0.9} />
        <path d="M0 -34 C10 -26 14 -12 14 4 L14 22 L-14 22 L-14 4 C-14 -12 -10 -26 0 -34 Z" fill="none" stroke="#3b2a1a" strokeWidth={2.6} />
      </g>
    </g>
  ),

  // 5. Fluida: perahu layar di atas ombak + tetes air
  5: () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* ombak belakang yang menggulung */}
      <path d="M40 62 C33 66 35 79 50 81 L64 79 L64 62 Z" fill="#17479a" />
      <path d="M15 90 L14 78 C14 58 27 45 43 45 C55 45 63 53 60 62 C58 68 50 69 47 64 C52 64 54 60 51 57 C45 53 36 58 36 68 C36 76 44 80 54 79 C70 77 84 70 106 72 L106 84 L15 90 Z" fill="#2f7ff0" />
      <path d="M14 80 C16 70 20 62 26 57 C22 66 22 78 26 90 L14 92 Z" fill="#1f5fc8" fillOpacity={0.7} />
      <path d="M20 74 C22 61 31 52 42 50" fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={3} />
      <path d="M42 69 C44 74 49 76 55 76" fill="none" stroke="#7cc4ff" strokeWidth={2.4} />
      <path d="M34 48 C44 43 56 47 59 56" fill="none" stroke="#fff" strokeWidth={4} />
      <circle cx={62.5} cy={57} r={2} fill="#fff" />
      <circle cx={61} cy={66} r={1.5} fill="#fff" />
      <path d="M15 90 L14 78 C14 58 27 45 43 45 C55 45 63 53 60 62 C58 68 50 69 47 64 C52 64 54 60 51 57 C45 53 36 58 36 68 C36 76 44 80 54 79 C70 77 84 70 106 72 L106 84 L15 90 Z" fill="none" stroke="#17479a" strokeWidth={2.6} />

      {/* tiang dan layar */}
      <line x1={75} y1={26} x2={75} y2={73} stroke="#5a3a17" strokeWidth={4.2} />
      <line x1={75} y1={26} x2={75} y2={73} stroke="#8a5a2b" strokeWidth={2} />
      <path d="M75 23 L89 27.5 L75 32 Z" fill="#f0433b" stroke="#8f1f1a" strokeWidth={2} />
      <path d="M78 30 C92 40 100 54 101 68 L78 68 Z" fill="#fffaf0" />
      <path d="M78 50 L97.4 50 L99.3 56 L78 56 Z" fill="#ff7a1a" />
      <path d="M90 39 C97 48 100 58 101 68 L93 68 C94 58 93 48 90 39 Z" fill="#1f2a44" fillOpacity={0.1} />
      <path d="M81 36 L81 47" fill="none" stroke="#fff" strokeOpacity={0.9} strokeWidth={2.2} />
      <path d="M78 30 C92 40 100 54 101 68 L78 68 Z" fill="none" stroke="#5a3a17" strokeWidth={2.5} />
      <path d="M72 34 C64 46 58 58 56 68 L72 68 Z" fill="#12b3a3" />
      <path d="M72 34 L72 68 L67 68 C68 56 70 46 72 34 Z" fill="#0b7f74" fillOpacity={0.6} />
      <path d="M68 44 C65 50 62 56 61 61" fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={2} />
      <path d="M72 34 C64 46 58 58 56 68 L72 68 Z" fill="none" stroke="#0a5f57" strokeWidth={2.5} />

      {/* lambung perahu */}
      <path d="M52 71 L102 71 L94 85 Q92 88 88 88 L62 88 Q58 88 56 85 Z" fill="#b06a2e" />
      <path d="M53.2 73.5 L100.6 73.5 L98.8 77 L55.2 77 Z" fill="#f0433b" />
      <path d="M86 77 L98.8 77 L94 85 Q92 88 88 88 L80 88 Z" fill="#6b4b26" fillOpacity={0.55} />
      <line x1={56} y1={72.6} x2={84} y2={72.6} stroke="#fff" strokeOpacity={0.55} strokeWidth={1.6} />
      <circle cx={66} cy={81} r={2} fill="#fffaf0" stroke="#5a3a17" strokeWidth={1.2} />
      <circle cx={75} cy={81} r={2} fill="#fffaf0" stroke="#5a3a17" strokeWidth={1.2} />
      <path d="M52 71 L102 71 L94 85 Q92 88 88 88 L62 88 Q58 88 56 85 Z" fill="none" stroke="#5a3a17" strokeWidth={2.6} />

      {/* ombak depan */}
      <path d="M14 88 C24 85 32 88 40 85 C50 81 58 87 68 84 C78 81 88 87 98 83 C102 81.5 104 81 106 81 C108 89 105 99 93 103 Q77 106 60 106 Q43 106 27 103 C15 99 12 93 14 88 Z" fill="#3b8df5" />
      <path d="M17 97 C40 100 80 100 105 95 C103 99 99 102 93 103 Q77 106 60 106 Q43 106 27 103 C22 101.5 19 99.5 17 97 Z" fill="#1f5fc8" />
      <path d="M18 88.5 C26 86.5 33 88.5 40 86 C50 82.5 58 88 68 85.5 C78 82.5 88 88 98 84.5" fill="none" stroke="#fff" strokeOpacity={0.85} strokeWidth={2.4} />
      <path d="M30 94 C36 92.5 42 93.5 48 92" fill="none" stroke="#9fd4ff" strokeWidth={2} />
      <path d="M72 95 C78 93.5 84 94.5 90 93" fill="none" stroke="#9fd4ff" strokeWidth={2} />
      <path d="M14 88 C24 85 32 88 40 85 C50 81 58 87 68 84 C78 81 88 87 98 83 C102 81.5 104 81 106 81 C108 89 105 99 93 103 Q77 106 60 106 Q43 106 27 103 C15 99 12 93 14 88 Z" fill="none" stroke="#17479a" strokeWidth={2.6} />

      {/* tetes air */}
      <path d="M30 18 C30 18 19 32 19 39 C19 45 24 50 30 50 C36 50 41 45 41 39 C41 32 30 18 30 18 Z" fill="#5cc2ff" />
      <path d="M33 23 C37 29 41 34 41 39 C41 45 36 50 30 50 C35 46 37 41 36.5 36 C36 31 34.5 27 33 23 Z" fill="#2f7ff0" fillOpacity={0.55} />
      <ellipse cx={25.5} cy={39} rx={2.6} ry={5.2} fill="#fff" fillOpacity={0.75} transform="rotate(15 25.5 39)" />
      <circle cx={27} cy={31.5} r={1.4} fill="#fff" fillOpacity={0.85} />
      <path d="M30 18 C30 18 19 32 19 39 C19 45 24 50 30 50 C36 50 41 45 41 39 C41 32 30 18 30 18 Z" fill="none" stroke="#1d5fb0" strokeWidth={2.5} />
    </g>
  ),

  // 6. Gelombang dan Bunyi: pengeras suara + busur gelombang
  6: () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* busur gelombang */}
      {[
        { r: 15, c: '#12b3a3', d: '#0b7f74' },
        { r: 26, c: '#2f7ff0', d: '#1d55b0' },
        { r: 37, c: '#ff5c9d', d: '#c23a72' },
      ].map((w) => (
        <g key={w.r}>
          <path d={arc(64, 61, w.r, 45)} fill="none" stroke={w.d} strokeWidth={9} />
          <path d={arc(64, 61, w.r, 45)} fill="none" stroke={w.c} strokeWidth={5.6} />
          <path d={arc(64, 61, w.r - 1, 30)} fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={1.6} transform="rotate(-10 64 61)" />
        </g>
      ))}

      {/* kotak belakang */}
      <rect x={15} y={46} width={25} height={30} rx={5} fill="#7a45e6" />
      <rect x={15} y={46} width={25} height={24} rx={5} fill="#8e5cf6" />
      <rect x={18.5} y={49} width={14} height={3} rx={1.5} fill="#fff" fillOpacity={0.5} />
      <circle cx={26} cy={63} r={4.6} fill="#ffc53d" stroke="#4b2a9e" strokeWidth={1.8} />
      <circle cx={24.8} cy={61.8} r={1.4} fill="#fff" fillOpacity={0.8} />
      <rect x={15} y={46} width={25} height={30} rx={5} fill="none" stroke="#4b2a9e" strokeWidth={2.6} />

      {/* corong */}
      <path d="M37 50 L58 29 Q62 26 64 29 L64 93 Q62 96 58 93 L37 72 Z" fill="#ff7a1a" />
      <path d="M37 61 L64 61 L64 93 Q62 96 58 93 L37 72 Z" fill="#e0560a" />
      <path d="M40 51 L57 34" fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={3} />
      <line x1={45} y1={42} x2={45} y2={80} stroke="#a8400a" strokeOpacity={0.55} strokeWidth={1.8} />
      <line x1={53} y1={34} x2={53} y2={88} stroke="#a8400a" strokeOpacity={0.55} strokeWidth={1.8} />
      <path d="M37 50 L58 29 Q62 26 64 29 L64 93 Q62 96 58 93 L37 72 Z" fill="none" stroke="#8a3a06" strokeWidth={2.6} />

      {/* membran */}
      <ellipse cx={64} cy={61} rx={7} ry={33} fill="#1f2a44" stroke="#141b2e" strokeWidth={2.4} />
      <ellipse cx={64.6} cy={61} rx={4.8} ry={26} fill="#3a4766" />
      <ellipse cx={65.2} cy={61} rx={2.8} ry={9} fill="#ffc53d" />
      <ellipse cx={64.4} cy={57.5} rx={1} ry={3.4} fill="#fff" fillOpacity={0.8} />
      <path d="M62 34 C60.5 42 60 50 60 58" fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={1.6} />
    </g>
  ),
}
