import { useLayoutEffect, useMemo, useRef, useState, type RefObject } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { useApp } from '../lib/appKonteks'
import { BAB, BAB_PENDEK, BAB_WARNA, COURSES, MAPEL_LIST, MAPEL_WARNA, type Course } from '../lib/kurikulum'
import { JUMLAH_SOAL } from '../lib/aturan'
import { bintang, courseAktif, ringkasan, statusCourse, type StatusCourse } from '../lib/progres'
import { getLenis } from '../hooks/useLenis'
import Ikon from '../components/Ikon'
import IkonBab from '../components/IkonBab'
import { HIASAN, SENI_BAB, Stiker } from '../components/stiker'
import maskot from '../assets/maskot.webp'

gsap.registerPlugin(ScrollTrigger)

interface Titik {
  x: number
  y: number
}

interface Hiasan {
  jenis: string
  x: number
  y: number
  ukuran: number
  putar: number
  teks?: string
  warna?: string
}

interface Tata {
  kolom: number
  lebar: number
  tinggi: number
  d: number
  token: number
  pita: number
  darat: number
  pos: Titik[]
  /** Titik jalur lengkap: petak ditambah titik bantu di setiap tikungan. */
  jalurTitik: Titik[]
  /** Indeks petak di dalam jalurTitik. */
  peta: number[]
}

type Progress = ReturnType<typeof useApp>['data']['progress']

const PAD_ATAS = 96
const TOTAL = COURSES.length + 1

/** Bilangan acak tetap dari indeks, supaya peta sama setiap kali dibuka. */
function acak(i: number, s: number) {
  const h = Math.sin(i * 127.1 + s * 311.7) * 43758.5453
  return h - Math.floor(h)
}

function hitungTata(lebar: number): Tata {
  const kolom = lebar < 480 ? 3 : lebar < 760 ? 4 : 5
  const kecil = kolom === 3
  const d = kecil ? 60 : 74
  const padX = kecil ? 44 : 120
  const langkah = (lebar - padX * 2) / kolom
  const tinggiBaris = d + (kecil ? 106 : 122)
  const pita = Math.min(d + 30, langkah - 8)
  const darat = pita * (kecil ? 1.35 : 1.5)
  // Pulau harus menyisakan tepi kertas supaya garis pantai dan ombak terlihat.
  const batas = darat / 2 + (kecil ? 30 : 64)
  const pos = Array.from({ length: TOTAL }, (_, i) => {
    const baris = Math.floor(i / kolom)
    const k = i % kolom
    const kol = baris % 2 === 0 ? k : kolom - 1 - k
    const jx = (acak(i, 1) - 0.5) * langkah * (kecil ? 0.3 : 0.42)
    const jy = (acak(i, 2) - 0.5) * (kecil ? 30 : 48)
    const x = Math.min(lebar - batas, Math.max(batas, padX + langkah * (kol + 0.5) + jx))
    return { x, y: PAD_ATAS + baris * tinggiBaris + d / 2 + jy }
  })
  const jalurTitik: Titik[] = []
  const peta: number[] = []
  const lengkung = padX * 0.62
  const tepi = darat / 2 + (kecil ? 14 : 46)
  pos.forEach((p, i) => {
    if (i > 0 && Math.floor(i / kolom) !== Math.floor((i - 1) / kolom)) {
      const a = pos[i - 1]
      const kanan = a.x > lebar / 2
      const x = kanan ? Math.min(lebar - tepi, Math.max(a.x, p.x) + lengkung) : Math.max(tepi, Math.min(a.x, p.x) - lengkung)
      jalurTitik.push({ x, y: (a.y + p.y) / 2 })
    }
    peta.push(jalurTitik.length)
    jalurTitik.push(p)
  })
  const baris = Math.ceil(TOTAL / kolom)
  return {
    kolom,
    lebar,
    d,
    token: kecil ? 54 : 64,
    pita,
    darat,
    tinggi: PAD_ATAS + baris * tinggiBaris + 40,
    pos,
    jalurTitik,
    peta,
  }
}

/** Kurva halus Catmull-Rom dari petak `dari` sampai petak `sampai`. */
function jalur(t: Tata, dari: number, sampai: number): string {
  const P = t.jalurTitik
  const a = t.peta[dari]
  const b = t.peta[sampai]
  const f = (n: number) => n.toFixed(1)
  let d = `M ${f(P[a].x)} ${f(P[a].y)}`
  if (a === b) return `${d} l 0.01 0`
  for (let k = a; k < b; k++) {
    const p0 = P[Math.max(0, k - 1)]
    const p1 = P[k]
    const p2 = P[k + 1]
    const p3 = P[Math.min(P.length - 1, k + 2)]
    d += ` C ${f(p1.x + (p2.x - p0.x) / 6)} ${f(p1.y + (p2.y - p0.y) / 6)} ${f(p2.x - (p3.x - p1.x) / 6)} ${f(p2.y - (p3.y - p1.y) / 6)} ${f(p2.x)} ${f(p2.y)}`
  }
  return d
}

const GRUP_BAB = Object.keys(BAB)
  .map(Number)
  .map((bab) => {
    const cs = COURSES.filter((c) => c.bab === bab)
    return { bab, awal: cs[0].index, akhir: cs[cs.length - 1].index }
  })

const BAB_BARU = new Set(GRUP_BAB.map((g) => g.awal))

/** Menempatkan hiasan di ruang kosong peta tanpa menabrak petak, label, atau jalur. */
function aturHiasan(t: Tata, aktif: number): Hiasan[] {
  const kecil = t.kolom === 3
  type Lingkaran = { x: number; y: number; r: number }
  const halangan: Lingkaran[] = []
  t.pos.forEach((p, i) => {
    const u = BAB_BARU.has(i) ? t.d * 1.22 : t.d
    halangan.push({ x: p.x, y: p.y, r: u * 0.62 + 10 })
    if (BAB_BARU.has(i) || i === COURSES.length) {
      const ly = p.y + u / 2 + 26
      halangan.push({ x: p.x - 26, y: ly, r: 30 }, { x: p.x + 26, y: ly, r: 30 })
    }
  })
  const P = t.jalurTitik
  for (let k = 1; k < P.length; k++) {
    const a = P[k - 1]
    const b = P[k]
    const n = Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 14)
    for (let j = 0; j <= n; j++) halangan.push({ x: a.x + ((b.x - a.x) * j) / n, y: a.y + ((b.y - a.y) * j) / n, r: t.pita / 2 + 4 })
  }
  const pa = t.pos[aktif]
  halangan.push({ x: pa.x, y: pa.y - t.d / 2 - t.token / 2, r: t.token / 2 + 10 })
  halangan.push({ x: t.pos[0].x + 60, y: 40, r: 60 })
  halangan.push({ x: t.lebar - 50, y: 50, r: kecil ? 42 : 54 })

  const s = kecil ? 0.8 : 1
  const rencana: (Omit<Hiasan, 'x' | 'y' | 'putar'> & { zona?: [number, number] })[] = [
    { jenis: 'camar', ukuran: 92 * s },
    { jenis: 'catatan', teks: 'latihan OSK', warna: '#1f9d5c', ukuran: 84 * s, zona: [0, 0.36] },
    { jenis: 'pohon', ukuran: 66 * s },
    { jenis: 'bintang', ukuran: 46 * s },
    { jenis: 'catatan', teks: 'menuju OSP', warna: '#2f7ff0', ukuran: 84 * s, zona: [0.36, 0.68] },
    { jenis: 'kamera', ukuran: 70 * s },
    { jenis: 'camar', ukuran: 80 * s },
    { jenis: 'catatan', teks: 'target OSN!', warna: '#f0433b', ukuran: 84 * s, zona: [0.68, 1] },
    { jenis: 'pohon', ukuran: 58 * s },
    { jenis: 'panah', ukuran: 48 * s },
    { jenis: 'bintang', ukuran: 40 * s },
    { jenis: 'pohon', ukuran: 62 * s },
    { jenis: 'camar', ukuran: 76 * s },
    { jenis: 'bintang', ukuran: 44 * s },
  ]
  const kandidat: Titik[] = []
  for (let y = 60; y < t.tinggi - 30; y += 16) for (let x = 24; x < t.lebar - 24; x += 16) kandidat.push({ x, y })
  kandidat.sort((p, q) => acak(p.x * 0.37 + p.y, 5) - acak(q.x * 0.37 + q.y, 5))

  const hasil: Hiasan[] = []
  const bebas = (x: number, y: number, r: number) =>
    x - r > 14 && x + r < t.lebar - 14 && y - r > 20 && y + r < t.tinggi - 14 &&
    halangan.every((h) => Math.hypot(h.x - x, h.y - y) > h.r + r) &&
    hasil.every((h) => Math.hypot(h.x - x, h.y - y) > (h.ukuran + r * 2) / 2 + 70)
  for (const [i, h] of rencana.entries()) {
    if (h.jenis !== 'catatan' && !HIASAN[h.jenis]) continue
    const r = h.jenis === 'catatan' ? h.ukuran * 0.64 : h.ukuran / 2
    const titik = kandidat.find((p) => {
      if (h.zona && (p.y < h.zona[0] * t.tinggi || p.y > h.zona[1] * t.tinggi)) return false
      return bebas(p.x, p.y, r)
    })
    if (titik) hasil.push({ ...h, x: titik.x, y: titik.y, putar: (acak(i, 9) - 0.5) * 24 })
  }
  return hasil
}

const kunciToken = (uid: string) => `myosn:token:${uid}`

export default function Peta() {
  const { profil, data } = useApp()
  const nav = useNavigate()
  const wadah = useRef<HTMLDivElement>(null)
  const token = useRef<HTMLDivElement>(null)
  const [lebar, setLebar] = useState(0)
  const aktif = courseAktif(data.progress)
  const [pilihId, setPilihId] = useState(aktif.id)
  const semuaLulus = data.progress[COURSES[COURSES.length - 1].id]?.passed ?? false
  const r = ringkasan(data.progress, data.attempts)
  const tata = useMemo(() => (lebar ? hitungTata(lebar) : null), [lebar])
  const hiasan = useMemo(() => (tata ? aturHiasan(tata, aktif.index) : []), [tata, aktif.index])
  const status = useMemo(() => COURSES.map((c) => statusCourse(c, data.progress)), [data.progress])
  const dipilih = COURSES.find((c) => c.id === pilihId) ?? aktif
  const babBerikut = GRUP_BAB.find((g) => g.awal > aktif.index)

  useLayoutEffect(() => {
    const el = wadah.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setLebar(Math.round(e.contentRect.width)))
    ro.observe(el)
    setLebar(Math.round(el.getBoundingClientRect().width))
    return () => ro.disconnect()
  }, [])

  // Bidak maskot melompat dari petak terakhir yang dilihat ke petak aktif.
  useGSAP(
    () => {
      if (!tata || !token.current || !profil) return
      const el = token.current
      const tujuan = aktif.index
      const titik = (i: number) => ({ x: tata.pos[i].x - tata.token / 2, y: tata.pos[i].y - tata.d / 2 - tata.token + 10 })
      const simpan = Number(localStorage.getItem(kunciToken(profil.id)) ?? tujuan)
      const dari = Number.isFinite(simpan) && simpan >= 0 && simpan < tujuan ? simpan : tujuan
      const kurangiGerak = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      gsap.killTweensOf(el)
      gsap.set(el, { ...titik(dari), scaleX: 1, scaleY: 1 })
      localStorage.setItem(kunciToken(profil.id), String(tujuan))
      if (dari === tujuan || kurangiGerak) {
        gsap.set(el, titik(tujuan))
        return
      }
      const tl = gsap.timeline({ delay: 0.6 })
      const langkah = tujuan - dari > 6 ? [tujuan] : Array.from({ length: tujuan - dari }, (_, i) => dari + i + 1)
      for (const i of langkah) {
        const t = titik(i)
        tl.to(el, { x: t.x, duration: 0.42, ease: 'power1.inOut' })
          .to(el, { y: () => Math.min(t.y, Number(gsap.getProperty(el, 'y'))) - 46, duration: 0.21, ease: 'power2.out' }, '<')
          .to(el, { y: t.y, duration: 0.21, ease: 'power2.in' }, '<0.21')
          .to(el, { scaleY: 0.82, scaleX: 1.12, duration: 0.08, yoyo: true, repeat: 1, transformOrigin: '50% 100%' })
      }
    },
    { dependencies: [tata, aktif.index, profil?.id], revertOnUpdate: false },
  )

  // Stabilo progres tergambar, stiker ditempel satu per satu saat digulir.
  useGSAP(
    () => {
      if (!tata || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const stabilo = wadah.current?.querySelector<SVGPathElement>('[data-stabilo]')
      if (stabilo) {
        const len = stabilo.getTotalLength()
        gsap.fromTo(
          stabilo,
          { strokeDasharray: len, strokeDashoffset: len },
          { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut', delay: 0.25, onComplete: () => gsap.set(stabilo, { clearProps: 'strokeDasharray,strokeDashoffset' }) },
        )
      }
      gsap.set('[data-stiker]', { opacity: 0, scale: 0.4, rotate: -18 })
      ScrollTrigger.batch('[data-stiker]', {
        start: 'top 95%',
        once: true,
        onEnter: (els) => gsap.to(els, { opacity: 1, scale: 1, rotate: 0, duration: 0.55, stagger: 0.05, ease: 'back.out(2)', overwrite: true }),
      })
      // Font tampilan bisa selesai dimuat setelah ini dan menggeser tinggi hero.
      document.fonts?.ready.then(() => ScrollTrigger.refresh())
    },
    { scope: wadah, dependencies: [tata?.kolom, lebar > 0, hiasan.length] },
  )

  function keAktif() {
    setPilihId(aktif.id)
    const el = document.getElementById(`petak-${aktif.id}`)
    if (!el) return
    const lenis = getLenis()
    if (lenis) lenis.scrollTo(el, { offset: -200, duration: 1.1 })
    else el.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  function klikPetak(c: Course, s: StatusCourse) {
    if (c.id === pilihId && s !== 'terkunci') nav(`/course/${c.id}`)
    else setPilihId(c.id)
  }

  const statistik = [
    { label: 'Petak lulus', nilai: `${r.lulus}/${r.total}`, warna: '#ff7a1a', muda: '#fff1e6', ikon: 'bendera' as const },
    { label: 'Bintang', nilai: `${r.bintang}`, warna: '#d99a00', muda: '#fff6d6', ikon: 'bintang' as const },
    { label: 'Hari beruntun', nilai: `${r.beruntun}`, warna: '#f0408a', muda: '#ffe8f1', ikon: 'api' as const },
    { label: 'Rata-rata nilai', nilai: r.rataRata == null ? 'Belum ada' : `${r.rataRata}`, warna: '#0fa596', muda: '#e3f7f4', ikon: 'sempurna' as const },
  ]

  const alatSamping = ['pensil', 'krayon', 'stabilo', 'kuas'].filter((k) => HIASAN[k])

  return (
    <div className="mx-auto max-w-6xl px-4 pb-44 pt-6 sm:px-6 lg:pb-16 md:pt-8">
      <section className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p className="font-tangan text-lg font-semibold text-jingga">Halo, {profil?.nama.split(' ')[0]}!</p>
          <h1 className="mt-1 font-display text-[clamp(1.9rem,4.2vw,2.9rem)] font-extrabold leading-[1.05]">
            {semuaLulus ? 'Semua petak sudah kamu taklukkan.' : r.lulus === 0 ? 'Petualanganmu dimulai di petak 1.' : `Kamu sudah melewati ${r.lulus} dari ${r.total} petak.`}
          </h1>
          <div className="mt-4 flex items-center gap-3" aria-label={`Progres ${r.persen} persen`}>
            <div className="h-3.5 w-full max-w-md overflow-hidden rounded-full bg-paper-2">
              <div className="h-full rounded-full bg-jingga transition-[width] duration-700" style={{ width: `${Math.max(r.persen, r.lulus ? 3 : 0)}%` }} />
            </div>
            <span className="font-display text-lg font-extrabold text-jingga-tua">{r.persen}%</span>
          </div>
        </div>
        <button type="button" onClick={keAktif} className="tombol tombol-tosca justify-self-start lg:justify-self-end">
          <Ikon nama="peta" size={19} />
          Lihat posisiku
        </button>
      </section>

      <ul className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4" aria-label="Ringkasan perjalanan">
        {statistik.map((s) => (
          <li key={s.label} className="flex items-center gap-3 rounded-2xl p-3" style={{ background: s.muda }}>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white" style={{ background: s.warna }}>
              <Ikon nama={s.ikon} size={20} />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[12.5px] font-bold text-ink-2">{s.label}</span>
              <span className="block truncate font-display text-xl font-extrabold leading-tight">{s.nilai}</span>
            </span>
          </li>
        ))}
      </ul>

      <ul className="mt-4 flex flex-wrap gap-2 text-[13px] font-bold" aria-label="Progres per mata pelajaran">
        {MAPEL_LIST.map((m) => (
          <li key={m} className="flex items-center gap-1.5 rounded-full px-3 py-1.5" style={{ background: MAPEL_WARNA[m].muda, color: MAPEL_WARNA[m].teks }}>
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: MAPEL_WARNA[m].utama }} />
            {m === 'IPBA' ? 'Bumi dan Antariksa' : m} {r.perMapel[m].lulus}/{r.perMapel[m].total}
          </li>
        ))}
      </ul>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_300px] lg:items-start">
        <div className="relative">
          {alatSamping.length > 0 && (
            <div className="pointer-events-none absolute -left-[58px] top-16 z-0 hidden w-[64px] rounded-l-xl bg-[#b07a46] py-4 shadow-[inset_-6px_0_0_rgba(0,0,0,0.12)] 2xl:block" aria-hidden="true">
              <span className="absolute inset-y-2 left-1/2 w-3 -translate-x-1/2 rounded-full bg-[#8a5a2e]/60" />
              {alatSamping.map((k, i) => (
                <div key={k} className="relative -ml-3 -rotate-45" style={{ marginTop: i ? -14 : 0 }}>
                  <Stiker size={84} tepi={3}>{HIASAN[k]()}</Stiker>
                </div>
              ))}
            </div>
          )}
          <div
            className="relative rounded-[18px] border-2 border-[#e2cc9f] shadow-[0_6px_0_#efe0bf,0_18px_30px_-18px_rgba(107,75,38,0.45)]"
            style={{
              backgroundColor: '#f8eed7',
              backgroundImage: 'linear-gradient(#e6d3ac 1.2px, transparent 1.2px), linear-gradient(90deg, #e6d3ac 1.2px, transparent 1.2px)',
              backgroundSize: '44px 44px',
              backgroundPosition: '-1px -1px',
            }}
          >
            <div className="pointer-events-none absolute inset-3 rounded-[10px] border-2 border-[#d9c193]/80" aria-hidden="true" />
            <div
              className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-16 -translate-x-1/2 md:block"
              style={{ background: 'linear-gradient(90deg, transparent, rgba(107,75,38,0.10) 45%, rgba(255,255,255,0.35) 52%, transparent)' }}
              aria-hidden="true"
            />
            <div ref={wadah} className="relative" style={{ height: tata?.tinggi ?? 1400 }}>
              <h2 className="sr-only">Peta course</h2>
              {tata && (
                <PetaIsi
                  tata={tata}
                  hiasan={hiasan}
                  status={status}
                  progress={data.progress}
                  aktif={aktif}
                  semuaLulus={semuaLulus}
                  dipilihId={dipilih.id}
                  babBerikut={babBerikut}
                  klikPetak={klikPetak}
                  token={token}
                />
              )}
            </div>
          </div>
        </div>

        <CatatanMisi
          c={dipilih}
          s={status[dipilih.index]}
          aktif={aktif}
          sekarang={dipilih.id === aktif.id && !semuaLulus}
          skor={data.progress[dipilih.id]?.bestScore ?? null}
          keAktif={keAktif}
        />
      </div>
    </div>
  )
}

function PetaIsi({
  tata, hiasan, status, progress, aktif, semuaLulus, dipilihId, babBerikut, klikPetak, token,
}: {
  tata: Tata
  hiasan: Hiasan[]
  status: StatusCourse[]
  progress: Progress
  aktif: Course
  semuaLulus: boolean
  dipilihId: string
  babBerikut: (typeof GRUP_BAB)[number] | undefined
  klikPetak: (c: Course, s: StatusCourse) => void
  token: RefObject<HTMLDivElement | null>
}) {
  const kecil = tata.kolom === 3
  const semua = jalur(tata, 0, COURSES.length)
  const gelombang = kecil ? 16 : 24
  const lebarSvg = tata.lebar + 80
  const tinggiSvg = tata.tinggi + 80
  const ukur = babBerikut && !semuaLulus ? { a: tata.pos[aktif.index], b: tata.pos[babBerikut.awal], n: babBerikut.awal - aktif.index, bab: babBerikut.bab } : null
  const sudut = ukur ? (Math.atan2(ukur.b.y - ukur.a.y, ukur.b.x - ukur.a.x) * 180) / Math.PI : 0
  const sudutBaca = sudut > 90 ? sudut - 180 : sudut < -90 ? sudut + 180 : sudut
  return (
    <>
      <svg className="absolute inset-0 overflow-visible" width={tata.lebar} height={tata.tinggi} aria-hidden="true">
        <defs>
          <filter id="pantai" filterUnits="userSpaceOnUse" x={-40} y={-40} width={lebarSvg} height={tinggiSvg}>
            <feTurbulence type="fractalNoise" baseFrequency="0.016" numOctaves="3" seed="4" />
            <feDisplacementMap in="SourceGraphic" scale={gelombang} />
          </filter>
          <filter id="goyang" filterUnits="userSpaceOnUse" x={-20} y={-20} width={tata.lebar + 40} height={tata.tinggi + 40}>
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="7" />
            <feDisplacementMap in="SourceGraphic" scale="5" />
          </filter>
          <filter id="cat" filterUnits="userSpaceOnUse" x={-20} y={-20} width={tata.lebar + 40} height={tata.tinggi + 40}>
            <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="11" />
            <feDisplacementMap in="SourceGraphic" scale="10" />
          </filter>
          {[
            { id: 'ombak1', w: 34, sela: 6, dash: '80 52' },
            { id: 'ombak2', w: 64, sela: 5, dash: '46 74' },
          ].map((o) => (
            <mask key={o.id} id={o.id} maskUnits="userSpaceOnUse" x={-40} y={-40} width={lebarSvg} height={tinggiSvg}>
              <g filter="url(#pantai)" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d={semua} stroke="#fff" strokeWidth={tata.darat + o.w} strokeDasharray={o.dash} />
                <path d={semua} stroke="#000" strokeWidth={tata.darat + o.w - o.sela} />
              </g>
            </mask>
          ))}
        </defs>

        <rect x={-40} y={-40} width={lebarSvg} height={tinggiSvg} fill="#8a6a40" opacity={0.55} mask="url(#ombak1)" />
        <rect x={-40} y={-40} width={lebarSvg} height={tinggiSvg} fill="#8a6a40" opacity={0.32} mask="url(#ombak2)" />

        <g filter="url(#pantai)" opacity={0.9} fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={semua} stroke="#9c7649" strokeWidth={tata.darat + 6} />
          <path d={semua} stroke="#e7cd9c" strokeWidth={tata.darat} />
          <path d={semua} stroke="#d8b77f" strokeOpacity={0.55} strokeWidth={tata.darat * 0.55} strokeDasharray="140 90 60 120" />
        </g>

        <g filter="url(#cat)" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {GRUP_BAB.map((g) => (
            <path key={`t${g.bab}`} d={jalur(tata, g.awal, g.akhir)} stroke={BAB_WARNA[g.bab].utama} strokeOpacity={0.3} strokeWidth={tata.pita + 8} />
          ))}
          {GRUP_BAB.map((g) => (
            <path key={`i${g.bab}`} d={jalur(tata, g.awal, g.akhir)} stroke={BAB_WARNA[g.bab].muda} strokeOpacity={0.8} strokeWidth={tata.pita - 4} />
          ))}
        </g>

        {aktif.index > 0 && (
          <path data-stabilo d={jalur(tata, 0, aktif.index)} fill="none" stroke="#ffe14d" strokeOpacity={0.8} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
        )}
        <path d={semua} fill="none" stroke="#5b4325" strokeWidth={2.6} strokeDasharray="8 9" strokeLinecap="round" filter="url(#goyang)" />

        {ukur && ukur.n > 1 && Math.hypot(ukur.b.x - ukur.a.x, ukur.b.y - ukur.a.y) > 170 && (
          <g>
            <line x1={ukur.a.x} y1={ukur.a.y} x2={ukur.b.x} y2={ukur.b.y} stroke="#fff" strokeWidth={3.2} strokeDasharray="7 7" strokeLinecap="round" />
            <text
              x={(ukur.a.x + ukur.b.x) / 2}
              y={(ukur.a.y + ukur.b.y) / 2 - 8}
              textAnchor="middle"
              transform={`rotate(${sudutBaca.toFixed(1)} ${(ukur.a.x + ukur.b.x) / 2} ${(ukur.a.y + ukur.b.y) / 2})`}
              className="font-tangan"
              fontSize={kecil ? 13 : 15}
              fontWeight={700}
              fill="#fff"
              stroke="#6b4b26"
              strokeWidth={3}
              paintOrder="stroke"
            >
              {ukur.n} petak ke Bab {ukur.bab}
            </text>
          </g>
        )}
      </svg>

      {HIASAN.kompas && (
        <div className="pointer-events-none absolute right-3 top-3 z-[1]" style={{ rotate: '-8deg' }} aria-hidden="true">
          <Stiker size={kecil ? 74 : 96} tepi={4}>{HIASAN.kompas()}</Stiker>
        </div>
      )}

      <div
        className="pointer-events-none absolute z-[2] flex items-end gap-1 font-tangan text-[18px] font-bold text-[#5b4325]"
        style={{ left: Math.max(16, tata.pos[0].x - tata.d / 2 - 4), top: 16 }}
        aria-hidden="true"
      >
        Mulai di sini
        <svg width="30" height="30" viewBox="0 0 34 34">
          <path d="M4 6c14 0 22 8 24 22" fill="none" stroke="#5b4325" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M22 24l6 5 3-7" fill="none" stroke="#5b4325" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {hiasan.map((h, i) =>
        h.jenis === 'catatan' ? (
          <span
            key={i}
            className="pointer-events-none absolute z-[1] whitespace-nowrap font-tangan font-extrabold"
            style={{ left: h.x, top: h.y, translate: '-50% -50%', rotate: `${h.putar}deg`, color: h.warna, fontSize: kecil ? 17 : 21 }}
            aria-hidden="true"
          >
            {h.teks}
            <svg className="absolute -bottom-2 left-0 w-full" height="8" viewBox="0 0 100 8" preserveAspectRatio="none">
              <path d="M2 5c20-4 40 2 60-1s26-2 36 0" fill="none" stroke={h.warna} strokeWidth="2.6" strokeLinecap="round" opacity="0.7" />
            </svg>
          </span>
        ) : (
          <div key={i} data-stiker className="pointer-events-none absolute z-[1]" style={{ left: h.x - h.ukuran / 2, top: h.y - h.ukuran / 2 }} aria-hidden="true">
            <div style={{ rotate: `${h.putar}deg` }}>
              <Stiker size={h.ukuran} tepi={4}>{HIASAN[h.jenis]()}</Stiker>
            </div>
          </div>
        ),
      )}

      {(() => {
        const f = tata.pos[COURSES.length]
        const u = kecil ? 66 : 84
        const silang = (
          <svg viewBox="0 0 24 24" width="18" height="18">
            <path d="M5 5l14 14M19 5L5 19" stroke="#f0433b" strokeWidth="4" strokeLinecap="round" />
          </svg>
        )
        return (
          <div className="pointer-events-none absolute z-[2] grid justify-items-center" style={{ left: f.x - 60, top: f.y - u / 2, width: 120 }} aria-hidden="true">
            {HIASAN.peti ? (
              <Stiker size={u} tepi={4}>{HIASAN.peti()}</Stiker>
            ) : (
              <span className="grid h-12 w-12 rotate-[-6deg] place-items-center rounded-md border-2 border-[#6b4b26] bg-[#fffaf0]">{silang}</span>
            )}
            <span className="-mt-1 flex items-center gap-1 font-tangan text-xl font-extrabold text-merah">
              {silang}
              OSN!
            </span>
          </div>
        )
      })()}

      <ol className="contents">
        {COURSES.map((c, i) => {
          const s = status[i]
          const p = progress[c.id]
          const w = BAB_WARNA[c.bab]
          const sekarang = c.id === aktif.id && !semuaLulus
          const terpilih = c.id === dipilihId
          const babBaru = BAB_BARU.has(i)
          const { x, y } = tata.pos[i]
          const u = Math.round(babBaru ? tata.d * 1.22 : tata.d)
          const putar = (acak(i, 3) - 0.5) * 22
          const misteri = babBerikut?.awal === i && s === 'terkunci'
          const seni = SENI_BAB[c.bab]
          return (
            <li key={c.id} id={`petak-${c.id}`} className="absolute z-[3]" style={{ left: x - u / 2, top: y - u / 2, width: u, height: u }}>
              <button
                type="button"
                data-stiker
                onClick={() => klikPetak(c, s)}
                aria-pressed={terpilih}
                aria-label={`Petak ${i + 1}, ${c.judul}, ${s === 'lulus' ? `lulus, nilai terbaik ${p?.bestScore}` : s === 'terbuka' ? 'terbuka' : 'terkunci'}`}
                className="group relative block h-full w-full rounded-full"
              >
                <span className="absolute inset-0 block transition-transform duration-150 group-hover:-translate-y-1 group-hover:rotate-3 group-active:translate-y-0.5">
                  {sekarang && <span className="absolute -inset-1.5 animate-ping rounded-full border-[3px] border-jingga/60 [animation-duration:1.8s]" aria-hidden="true" />}
                  {terpilih && (
                    <svg className="absolute -left-3 -top-3 overflow-visible" viewBox="0 0 100 100" width={u + 24} height={u + 24} aria-hidden="true">
                      <path d="M52 6C78 5 96 24 94 50S74 95 48 94 5 74 6 48 26 8 56 9" fill="none" stroke={s === 'terkunci' ? '#8592aa' : '#f0433b'} strokeWidth="3.4" strokeLinecap="round" />
                    </svg>
                  )}
                  <span className="absolute inset-0 block" style={{ rotate: `${putar}deg` }}>
                    {seni ? (
                      <Stiker size={u} pudar={s === 'terkunci'}>{seni()}</Stiker>
                    ) : (
                      <span className="grid h-full w-full place-items-center rounded-full bg-white" style={{ boxShadow: `inset 0 0 0 3px ${w.utama}` }}>
                        <IkonBab bab={c.bab} size={Math.round(u * 0.6)} className={s === 'terkunci' ? 'opacity-40 grayscale' : ''} />
                      </span>
                    )}
                  </span>
                  <span className="absolute -left-1 -top-1 grid h-6 min-w-6 rotate-[-6deg] place-items-center rounded-md border-2 border-[#6b4b26] bg-[#fffaf0] px-1 font-display text-[12px] font-bold leading-none text-[#5b4325]">
                    {i + 1}
                  </span>
                  {s === 'terkunci' && !misteri && (
                    <span className="absolute -bottom-0.5 -right-0.5 grid h-6 w-6 place-items-center rounded-full border-2 border-white bg-[#8592aa] text-white">
                      <Ikon nama="gembok" size={12} strokeWidth={2.8} />
                    </span>
                  )}
                  {misteri && HIASAN.tanya && (
                    <span className="absolute -right-3 -top-4 block rotate-12">
                      <Stiker size={Math.round(u * 0.55)} tepi={4}>{HIASAN.tanya()}</Stiker>
                    </span>
                  )}
                  {sekarang && HIASAN.paku && (
                    <span className="absolute -bottom-5 -right-5 z-[1] block rotate-[20deg]">
                      <Stiker size={Math.round(u * 0.62)} tepi={3}>{HIASAN.paku()}</Stiker>
                    </span>
                  )}
                  {s === 'lulus' && (
                    <span className="absolute -bottom-2.5 left-1/2 flex -translate-x-1/2 gap-px rounded-full border-2 border-white bg-[#5b4325] px-1.5 py-0.5" aria-hidden="true">
                      {[0, 1, 2].map((k) => (
                        <Ikon key={k} nama="bintang" size={11} strokeWidth={2.4} className={k < bintang(p?.bestScore) ? 'fill-kuning text-kuning' : 'text-white/40'} />
                      ))}
                    </span>
                  )}
                </span>
              </button>
              {babBaru && (
                <span
                  className="pointer-events-none absolute left-1/2 top-full block -translate-x-1/2 text-center leading-tight"
                  style={{ marginTop: s === 'lulus' ? 14 : 6, width: Math.max(100, u + 40) }}
                  aria-hidden="true"
                >
                  <span className="inline-block rounded-sm px-1.5 font-display text-[11px] font-extrabold uppercase tracking-wider text-white" style={{ background: w.utama }}>
                    Bab {c.bab}
                  </span>
                  <span className="block font-tangan text-[15px] font-bold text-[#4a3519]">{BAB_PENDEK[c.bab]}</span>
                </span>
              )}
            </li>
          )
        })}
      </ol>

      {aktif.index >= tata.kolom && !semuaLulus && (() => {
        const p = tata.pos[aktif.index]
        const kanan = p.x > tata.lebar / 2
        return (
          <span
            className="pointer-events-none absolute z-[4] whitespace-nowrap font-tangan text-[15px] font-extrabold text-[#5b4325]"
            style={{
              left: p.x + (kanan ? -tata.token / 2 - 8 : tata.token / 2 + 8),
              top: p.y - tata.d / 2 - tata.token * 0.75,
              translate: kanan ? '-100% 0' : '0 0',
              rotate: '-6deg',
            }}
            aria-hidden="true"
          >
            <span className="bg-[linear-gradient(transparent_45%,#ffe14d_45%,#ffe14d_88%,transparent_88%)] px-1">kamu di sini</span>
          </span>
        )
      })()}

      <div ref={token} className="pointer-events-none absolute left-0 top-0 z-[5]" style={{ width: tata.token, height: tata.token }} aria-hidden="true">
        <img src={maskot} alt="" width={tata.token} height={tata.token} className="h-full w-full object-contain drop-shadow-[2px_4px_0_rgba(107,75,38,0.3)]" />
      </div>
    </>
  )
}

function CatatanMisi({
  c, s, aktif, sekarang, skor, keAktif,
}: {
  c: Course
  s: StatusCourse
  aktif: Course
  sekarang: boolean
  skor: number | null
  keAktif: () => void
}) {
  const sebelum = COURSES[c.index - 1]
  const judulCatatan = s === 'lulus' ? 'Sudah kamu taklukkan' : s === 'terkunci' ? 'Masih terkunci' : sekarang ? 'Misi berikutnya' : 'Petak terbuka'
  const terkunci = s === 'terkunci'
  const seni = SENI_BAB[c.bab]
  return (
    <aside
      aria-live="polite"
      aria-label="Petak yang dipilih"
      className="fixed inset-x-3 bottom-[calc(78px+env(safe-area-inset-bottom))] z-20 md:bottom-4 lg:sticky lg:inset-auto lg:top-24 lg:bottom-auto lg:z-auto"
    >
      <div className="relative mx-auto max-w-xl lg:rotate-[2deg]">
        <div className="absolute inset-x-5 -top-2 z-[1] hidden justify-between lg:flex" aria-hidden="true">
          {Array.from({ length: 7 }, (_, i) => (
            <span key={i} className="h-4 w-2.5 rounded-full border-2 border-[#6b4b26] bg-[#3a2a17]" />
          ))}
        </div>
        <span className="absolute -right-4 top-4 z-[1] hidden h-6 w-20 rotate-[38deg] bg-[#cfe6bd]/90 lg:block" aria-hidden="true" />
        <div
          className="relative p-3.5 shadow-[0_10px_24px_-10px_rgba(31,42,68,0.5)] lg:p-5 lg:pt-7"
          style={{
            background: '#fdf6e3',
            backgroundImage: 'repeating-linear-gradient(transparent 0 27px, rgba(47,127,240,0.13) 27px 28px)',
            clipPath: 'polygon(0 0,100% 0,100% 96%,96% 100%,88% 97%,78% 100%,66% 97%,54% 100%,42% 97%,30% 100%,18% 97%,8% 100%,0 97%)',
          }}
        >
          <div className="flex items-center gap-3 lg:block">
            <span className="block shrink-0 lg:mb-2 lg:-ml-1">
              <span className="lg:hidden">
                {seni ? <Stiker size={56} pudar={terkunci}>{seni()}</Stiker> : <IkonBab bab={c.bab} size={44} />}
              </span>
              <span className="hidden lg:block">
                {seni ? <Stiker size={92} pudar={terkunci}>{seni()}</Stiker> : <IkonBab bab={c.bab} size={72} />}
              </span>
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-tangan text-[14px] font-bold" style={{ color: terkunci ? '#66718c' : BAB_WARNA[c.bab].teks }}>{judulCatatan}</p>
              <p className="truncate font-tangan text-[18px] font-extrabold leading-tight text-[#3a2a17] lg:whitespace-normal lg:text-[22px]">
                {c.index + 1}. {c.judul}
              </p>
              <p className="mt-0.5 hidden text-[13px] text-ink-soft lg:block">Bab {c.bab}: {BAB[c.bab]}</p>
            </div>
            <div className="shrink-0 lg:hidden">
              {terkunci ? (
                <button type="button" onClick={keAktif} className="tombol min-h-11 px-3 text-sm">Ke petak {aktif.index + 1}</button>
              ) : (
                <Link to={`/course/${c.id}`} className="tombol tombol-hijau min-h-11 px-3 text-sm">{s === 'lulus' ? 'Buka' : 'Mulai'}</Link>
              )}
            </div>
          </div>

          <div className="hidden lg:block">
            <p className="mt-2 font-tangan text-[15px] leading-[28px] text-ink-2">
              {s === 'lulus'
                ? `Nilai terbaikmu ${skor}. Kamu boleh membaca dan berlatih lagi kapan saja.`
                : terkunci
                  ? `Lulus dulu di petak ${c.index}: ${sebelum?.judul}, dengan nilai minimal 80.`
                  : `Baca materinya minimal 3 menit, lalu kerjakan ${JUMLAH_SOAL} soal. Nilai 80 membuka petak berikutnya.`}
            </p>
            {s === 'lulus' && (
              <p className="mt-1 flex items-center gap-1" aria-label={`${bintang(skor)} dari 3 bintang`}>
                {[0, 1, 2].map((k) => (
                  <Ikon key={k} nama="bintang" size={22} strokeWidth={2} className={k < bintang(skor) ? 'fill-kuning text-[#c98d00]' : 'text-ink/20'} />
                ))}
              </p>
            )}
            <div className="mt-3 pb-2">
              {terkunci ? (
                <button type="button" onClick={keAktif} className="tombol min-h-11 px-3.5 text-[15px]">
                  Ke petak {aktif.index + 1}
                </button>
              ) : (
                <Link to={`/course/${c.id}`} className="tombol tombol-hijau min-h-11 px-4 text-[15px]">
                  {s === 'lulus' ? 'Buka lagi' : 'Mulai belajar'}
                  <Ikon nama="kanan" size={17} />
                </Link>
              )}
            </div>
            <p className="mt-2 pb-2 font-tangan text-[13px] leading-snug text-ink-soft">Ketuk stiker di peta untuk melihat petak lain. Ketuk sekali lagi untuk membukanya.</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
