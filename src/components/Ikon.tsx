import type { SVGProps } from 'react'

export type NamaIkon =
  | 'peta' | 'grafik' | 'tim' | 'keluar' | 'gembok' | 'centang' | 'bintang' | 'buku' | 'jam' | 'kiri' | 'kanan'
  | 'ulang' | 'langkah' | 'sempurna' | 'bangkit' | 'kilat' | 'api' | 'mahkota' | 'atom' | 'tabung' | 'daun'
  | 'silang' | 'info' | 'bendera' | 'mata' | 'mataTutup' | 'perangkat' | 'awan' | 'piala' | 'kamera' | 'pensil'

const P: Record<NamaIkon, React.ReactNode> = {
  peta: <><path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20z" /><path d="M9 4v13.5M15 6.5V20" /></>,
  grafik: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>,
  tim: <><circle cx="9" cy="8" r="3.2" /><path d="M3 20c0-3.4 2.7-6 6-6s6 2.6 6 6" /><circle cx="17.5" cy="9" r="2.4" /><path d="M16.5 14.2c2.6.3 4.5 2.6 4.5 5.3" /></>,
  keluar: <><path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4" /><path d="M10 16l-4-4 4-4M6 12h10" /></>,
  gembok: <><rect x="4.5" y="10.5" width="15" height="10" rx="2.5" /><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" /><path d="M12 14.5v2.5" /></>,
  centang: <path d="M4.5 12.5l5 5L19.5 7" />,
  bintang: <path d="M12 3.2l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-3-5.4 3 1.1-6-4.5-4.2 6.1-.8z" />,
  buku: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" /><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" /></>,
  jam: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>,
  kiri: <path d="M14.5 5l-7 7 7 7" />,
  kanan: <path d="M9.5 5l7 7-7 7" />,
  ulang: <><path d="M4 12a8 8 0 1 0 2.4-5.7" /><path d="M4 4v4.5h4.5" /></>,
  langkah: <><path d="M7 3.5c2 0 3 1.8 3 4.2 0 2.6-1 4.3-3 4.3s-3-1.7-3-4.3C4 5.3 5 3.5 7 3.5z" /><path d="M4.5 14.5h5v1.5a2.5 2.5 0 0 1-5 0z" /><path d="M17 8c2 0 3 1.8 3 4.2 0 2.6-1 4.3-3 4.3s-3-1.7-3-4.3C14 9.8 15 8 17 8z" /><path d="M14.5 19h5v.5a2.5 2.5 0 0 1-5 0z" /></>,
  sempurna: <><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4.5" /><circle cx="12" cy="12" r="1" /></>,
  bangkit: <><path d="M4 18l5-5 4 3 7-8" /><path d="M15 8h5v5" /></>,
  kilat: <path d="M13 2.5L5 13.5h6l-1 8 8-11h-6z" />,
  api: <path d="M12 21.5c-4 0-7-2.8-7-6.6 0-3.3 2.2-5.5 3.6-7.4.3 1.8 1.2 2.9 2.3 3.3C10.5 7 12 4.3 14 2.5c.4 3 2.3 4.6 3.6 6.4 1 1.4 1.4 2.8 1.4 4.6 0 4.6-3 8-7 8z" />,
  mahkota: <><path d="M3.5 8l4.5 4 4-6.5 4 6.5 4.5-4-2 10.5h-13z" /><path d="M5.5 21h13" /></>,
  atom: <><circle cx="12" cy="12" r="1.6" /><ellipse cx="12" cy="12" rx="9.5" ry="3.8" /><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" /></>,
  tabung: <><path d="M9 3h6M10 3v6.5L4.8 18.6A1.6 1.6 0 0 0 6.2 21h11.6a1.6 1.6 0 0 0 1.4-2.4L14 9.5V3" /><path d="M7.5 15h9" /></>,
  daun: <><path d="M5 19C5 9 11 4 20 4c0 9-5 15-15 15z" /><path d="M5 19c3-4 6-6.5 10-9" /></>,
  silang: <path d="M6 6l12 12M18 6L6 18" />,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v6M12 7.5v.5" /></>,
  bendera: <><path d="M5 21V4" /><path d="M5 4h12l-2.5 4L17 12H5" /></>,
  mata: <><path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" /><circle cx="12" cy="12" r="3" /></>,
  mataTutup: <><path d="M3 3l18 18" /><path d="M10.6 5.6A10 10 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a17 17 0 0 1-3 3.7M6.6 6.6C4 8.3 2.5 12 2.5 12s3.5 6.5 9.5 6.5c1.6 0 3-.4 4.2-1" /></>,
  perangkat: <><rect x="6" y="2.5" width="12" height="19" rx="2.5" /><path d="M10.5 18.5h3" /></>,
  piala: <><path d="M8 4h8v5a4 4 0 0 1-8 0z" /><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4" /><path d="M12 13v4M8.5 20.5h7M9.5 17h5v3.5h-5z" /></>,
  kamera: <><path d="M4 8h3l1.6-2.5h6.8L17 8h3v11H4z" /><circle cx="12" cy="13.2" r="3.4" /></>,
  pensil: <><path d="M15.5 4.5l4 4L9 19H5v-4z" /><path d="M13 7l4 4" /></>,
  awan: <path d="M7 18.5a4.5 4.5 0 0 1-.6-9A6 6 0 0 1 18 8.6a4 4 0 0 1-.5 9.9z" />,
}

export default function Ikon({ nama, size = 22, strokeWidth = 2.3, ...rest }: { nama: NamaIkon; size?: number; strokeWidth?: number } & SVGProps<SVGSVGElement>) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>
      {P[nama]}
    </svg>
  )
}
