import type { ReactNode } from 'react'

const I = '#1f2a44'
const g = { stroke: I, strokeWidth: 2.5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const }

const GAMBAR: Record<number, ReactNode> = {
  1: (
    <g transform="rotate(-35 32 32)">
      <rect x="6" y="22" width="52" height="20" rx="3.5" fill="#ffc53d" {...g} />
      {[13, 19, 25, 31, 37, 43, 49].map((x, i) => (
        <line key={x} x1={x} y1="22" x2={x} y2={i % 2 ? 29 : 33} {...g} strokeWidth={2} />
      ))}
    </g>
  ),
  2: (
    <g>
      <path d="M19.5 38h25l5.2 9.3a3 3 0 0 1-2.6 4.7H16.9a3 3 0 0 1-2.6-4.7z" fill="#a98bff" />
      <path d="M26 10h12v14l12 22a4 4 0 0 1-3.5 6h-29A4 4 0 0 1 14 46l12-22z" fill="none" {...g} />
      <line x1="22.5" y1="10" x2="41.5" y2="10" {...g} />
      <circle cx="30" cy="31" r="2.2" fill="#a98bff" {...g} strokeWidth={1.8} />
      <circle cx="36" cy="25" r="1.6" fill="#a98bff" {...g} strokeWidth={1.6} />
      <circle cx="26" cy="45" r="1.8" fill="#fff" />
    </g>
  ),
  3: <path d="M37 5L13 36h15l-5 23 28-33H36l5-21z" fill="#ffc53d" {...g} />,
  4: (
    <g transform="rotate(40 32 32)">
      <path d="M25 44h14l-3 11-4-4-4 4z" fill="#ff7a1a" {...g} />
      <path d="M20 35l-8 10v5h8zM44 35l8 10v5h-8z" fill="#2f7ff0" {...g} />
      <path d="M32 5c8 6 12 16 12 28v12H20V33c0-12 4-22 12-28z" fill="#f0433b" {...g} />
      <circle cx="32" cy="25" r="5" fill="#bfe3ff" {...g} />
    </g>
  ),
  5: (
    <g>
      <path d="M32 6C24 20 15 28 15 39a17 17 0 0 0 34 0C49 28 40 20 32 6z" fill="#2f7ff0" {...g} />
      <path d="M23 40a9 9 0 0 0 7 9" fill="none" stroke="#fff" strokeWidth={3.2} strokeLinecap="round" />
    </g>
  ),
  6: (
    <g>
      <path d="M8 25h9l13-11v36L17 39H8z" fill="#12b3a3" {...g} />
      <path d="M37 24a10 10 0 0 1 0 16" fill="none" {...g} strokeWidth={3.2} />
      <path d="M43 17a19 19 0 0 1 0 30" fill="none" {...g} strokeWidth={3.2} />
      <path d="M49 11a27 27 0 0 1 0 42" fill="none" stroke="#ff5c9d" strokeWidth={3.2} strokeLinecap="round" />
    </g>
  ),
  7: (
    <g>
      <line x1="38" y1="38" x2="53" y2="53" stroke={I} strokeWidth={11} strokeLinecap="round" />
      <line x1="38" y1="38" x2="53" y2="53" stroke="#ff7a1a" strokeWidth={5.5} strokeLinecap="round" />
      <circle cx="27" cy="27" r="16" fill="#c4ecff" {...g} />
      <path d="M18 23a10 10 0 0 1 8-7" fill="none" stroke="#fff" strokeWidth={3.2} strokeLinecap="round" />
    </g>
  ),
  8: (
    <g>
      <path d="M12 10h13v22a7 7 0 0 0 14 0V10h13v22a20 20 0 0 1-40 0z" fill="#f0433b" {...g} />
      <path d="M12 10h13v9H12zM39 10h13v9H39z" fill="#dfe6f1" {...g} />
      <path d="M8 50l4-3M56 50l-4-3M32 60v-4" stroke="#ffc53d" strokeWidth={3} strokeLinecap="round" />
    </g>
  ),
  9: (
    <g>
      <circle cx="32" cy="32" r="15" fill="#ff8a1f" {...g} />
      <path d="M19 27c8 3 18 3 26 0M18 36c8 3 20 3 28 0" fill="none" stroke="#ffc98f" strokeWidth={3} strokeLinecap="round" />
      <ellipse cx="32" cy="33" rx="28" ry="8.5" transform="rotate(-18 32 33)" fill="none" stroke={I} strokeWidth={6.5} />
      <ellipse cx="32" cy="33" rx="28" ry="8.5" transform="rotate(-18 32 33)" fill="none" stroke="#ffc53d" strokeWidth={2.8} />
      <circle cx="52" cy="12" r="2" fill="#ffc53d" />
      <circle cx="10" cy="52" r="1.6" fill="#ffc53d" />
    </g>
  ),
  10: (
    <g>
      <path d="M27 12l-4-6M37 12l4-6" {...g} />
      <circle cx="32" cy="18" r="8" fill={I} />
      <circle cx="32" cy="37" r="18" fill="#f0433b" {...g} />
      <path d="M32 19v36" {...g} />
      <circle cx="24" cy="32" r="3.6" fill={I} />
      <circle cx="40" cy="32" r="3.6" fill={I} />
      <circle cx="25" cy="45" r="3" fill={I} />
      <circle cx="39" cy="45" r="3" fill={I} />
    </g>
  ),
  11: (
    <g>
      <path d="M30.5 30C24 14 7 9 9 24c1 9 11 10 21.5 8z" fill="#ff5c9d" {...g} />
      <path d="M33.5 30C40 14 57 9 55 24c-1 9-11 10-21.5 8z" fill="#ff5c9d" {...g} />
      <path d="M30.5 34c-8 2-17 8-13 16 4 6 11 0 13-10z" fill="#8e5cf6" {...g} />
      <path d="M33.5 34c8 2 17 8 13 16-4 6-11 0-13-10z" fill="#8e5cf6" {...g} />
      <rect x="29.5" y="20" width="5" height="30" rx="2.5" fill={I} />
      <path d="M31 20l-5-9M33 20l5-9" {...g} />
      <circle cx="18" cy="22" r="2.6" fill="#fff" />
      <circle cx="46" cy="22" r="2.6" fill="#fff" />
    </g>
  ),
  12: (
    <g>
      <ellipse cx="32" cy="32" rx="25" ry="20" fill="#8fdc7a" {...g} />
      <circle cx="36" cy="30" r="8.5" fill="#8e5cf6" {...g} />
      <circle cx="38" cy="28" r="2.6" fill="#d9c8ff" />
      <ellipse cx="19" cy="26" rx="4.5" ry="2.6" fill="#ffc53d" {...g} strokeWidth={2} />
      <ellipse cx="22" cy="40" rx="4" ry="2.4" fill="#ffc53d" {...g} strokeWidth={2} transform="rotate(25 22 40)" />
      <circle cx="47" cy="41" r="2" fill={I} />
      <circle cx="28" cy="46" r="1.6" fill={I} />
    </g>
  ),
  13: (
    <g>
      <path d="M8 56h48" {...g} />
      <rect x="28" y="36" width="8" height="20" rx="2" fill="#b0702f" {...g} />
      <path d="M17 41a10 10 0 0 1 1-19 14 14 0 0 1 28 0 10 10 0 0 1 1 19z" fill="#22b06b" {...g} />
      <circle cx="25" cy="27" r="2.4" fill="#f0433b" />
      <circle cx="39" cy="32" r="2.4" fill="#f0433b" />
    </g>
  ),
  14: (
    <g>
      <path d="M32 36v22" stroke="#22b06b" strokeWidth={4.5} strokeLinecap="round" />
      <path d="M32 52c-9 0-13-6-13-11 7 0 13 4 13 11zM32 47c8 0 12-5 12-9-7 0-12 3-12 9z" fill="#22b06b" {...g} strokeWidth={2.2} />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <circle key={a} cx={32 + 9.5 * Math.cos((a * Math.PI) / 180)} cy={23 + 9.5 * Math.sin((a * Math.PI) / 180)} r="6.5" fill="#ffc53d" {...g} strokeWidth={2.2} />
      ))}
      <circle cx="32" cy="23" r="6" fill="#ff7a1a" {...g} strokeWidth={2.2} />
    </g>
  ),
  15: (
    <g>
      <path d="M32 55C19 45 9 37 9 24a11.5 11.5 0 0 1 23-4 11.5 11.5 0 0 1 23 4c0 13-10 21-23 31z" fill="#f0433b" {...g} />
      <path d="M17 22a6.5 6.5 0 0 1 6-6" fill="none" stroke="#fff" strokeWidth={3.2} strokeLinecap="round" />
      <path d="M20 34h7l3-6 4 11 3-5h7" fill="none" stroke="#fff" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  ),
  16: (
    <g>
      {[
        [10, 23, 41],
        [27, 40, 24],
        [37, 41, 23],
        [54, 23, 41],
      ].map(([y, a, b]) => (
        <line key={y} x1={a} y1={y} x2={b} y2={y} stroke={I} strokeWidth={2.5} strokeLinecap="round" />
      ))}
      <path d="M22 6C22 16 42 22 42 32S22 48 22 58" fill="none" stroke={I} strokeWidth={8} strokeLinecap="round" />
      <path d="M22 6C22 16 42 22 42 32S22 48 22 58" fill="none" stroke="#2f7ff0" strokeWidth={4} strokeLinecap="round" />
      <path d="M42 6C42 16 22 22 22 32S42 48 42 58" fill="none" stroke={I} strokeWidth={8} strokeLinecap="round" />
      <path d="M42 6C42 16 22 22 22 32S42 48 42 58" fill="none" stroke="#ff5c9d" strokeWidth={4} strokeLinecap="round" />
    </g>
  ),
  17: (
    <g>
      <g transform="rotate(28 32 32)">
        <path d="M26 30h12v16a6 6 0 0 1-12 0z" fill="#22b06b" />
        <path d="M26 7h12v39a6 6 0 0 1-12 0z" fill="none" {...g} />
        <line x1="23" y1="7" x2="41" y2="7" {...g} />
        <circle cx="30" cy="38" r="1.8" fill="#bff0d4" />
        <circle cx="34" cy="44" r="1.4" fill="#bff0d4" />
      </g>
      <path d="M48 14v8M44 18h8" stroke="#ffc53d" strokeWidth={3} strokeLinecap="round" />
      <path d="M13 44v6M10 47h6" stroke="#ff5c9d" strokeWidth={2.6} strokeLinecap="round" />
    </g>
  ),
}

export default function IkonBab({ bab, size = 40, className }: { bab: number; size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} className={className} aria-hidden="true">
      {GAMBAR[bab] ?? null}
    </svg>
  )
}
