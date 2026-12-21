import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { useApp } from '../lib/appKonteks'
import { getCourse, materiUrl, MAPEL_WARNA } from '../lib/kurikulum'
import { MIN_BACA_DETIK, statusCourse } from '../lib/progres'
import { adaBank, JUMLAH_SOAL, KOMPOSISI, NILAI_LULUS } from '../lib/soal'
import { muatDraf, terjawabDraf } from '../lib/draf'
import Ikon from '../components/Ikon'
import Terkunci from '../components/Terkunci'
import TidakAda from './TidakAda'

const fmt = (d: number) => `${Math.floor(d / 60)}:${String(Math.floor(d % 60)).padStart(2, '0')}`

export default function Course() {
  const { id } = useParams()
  const c = getCourse(id)
  const { data, profil, tambahWaktuBaca, simpanWaktuBaca } = useApp()
  const nav = useNavigate()
  const lokasi = useLocation()
  const pesanMasuk = (lokasi.state as { pesan?: string } | null)?.pesan
  const awal = (c && data.progress[c.id]?.readSeconds) || 0
  const [detik, setDetik] = useState(awal)
  const [termuat, setTermuat] = useState(false)
  const tertunda = useRef(0)

  useEffect(() => {
    setDetik((c && data.progress[c.id]?.readSeconds) || 0)
    setTermuat(false)
    // hanya saat pindah course
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [c?.id])

  useEffect(() => {
    if (!c) return
    const iv = window.setInterval(() => {
      if (document.visibilityState !== 'visible') return
      setDetik((d) => d + 1)
      tertunda.current += 1
      if (tertunda.current >= 5) {
        tambahWaktuBaca(c.id, tertunda.current)
        tertunda.current = 0
      }
    }, 1000)
    return () => {
      window.clearInterval(iv)
      if (tertunda.current > 0) tambahWaktuBaca(c.id, tertunda.current)
      tertunda.current = 0
      void simpanWaktuBaca()
    }
  }, [c, tambahWaktuBaca, simpanWaktuBaca])

  if (!c) return <TidakAda />
  const status = statusCourse(c, data.progress)
  if (status === 'terkunci') return <Terkunci course={c} />

  const p = data.progress[c.id]
  const cukup = detik >= MIN_BACA_DETIK || !!p?.passed
  const sisa = Math.max(0, MIN_BACA_DETIK - detik)
  const persenBaca = Math.min(100, (detik / MIN_BACA_DETIK) * 100)
  const w = MAPEL_WARNA[c.mapel]
  const bank = adaBank(c.id)
  const draf = muatDraf(profil?.id, c.id)

  function mulai() {
    if (!c) return
    if (tertunda.current > 0) {
      tambahWaktuBaca(c.id, tertunda.current)
      tertunda.current = 0
    }
    nav(`/kuis/${c.id}`)
  }

  return (
    <div className="flex h-[calc(100dvh-68px-76px-env(safe-area-inset-bottom))] flex-col md:h-[calc(100dvh-68px)]">
      <div className="border-b-2 border-garis bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-3 py-2.5 sm:px-6">
          <Link to="/" className="tombol min-h-10 px-2.5 py-1 text-sm" aria-label="Kembali ke peta">
            <Ikon nama="kiri" size={18} />
            <span className="hidden sm:inline">Peta</span>
          </Link>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold uppercase tracking-wide" style={{ color: w.teks }}>
              Petak {c.index + 1} · Bab {c.bab} · {c.mapel === 'IPBA' ? 'Bumi dan Antariksa' : c.mapel}
            </p>
            <h1 className="truncate font-display text-lg font-bold leading-tight sm:text-xl">{c.judul}</h1>
          </div>
          <div className="flex w-full items-center gap-3 sm:w-auto">
            <div className="flex-1 sm:w-44 sm:flex-none" aria-live="off">
              <div className="flex items-center justify-between text-xs font-semibold text-ink-soft">
                <span className="flex items-center gap-1"><Ikon nama="jam" size={14} /> Waktu baca</span>
                <span>{cukup ? fmt(detik) : `${fmt(detik)} / ${fmt(MIN_BACA_DETIK)}`}</span>
              </div>
              <div className="mt-1 h-2.5 overflow-hidden rounded-full border-2 border-garis bg-paper" role="progressbar" aria-label="Waktu membaca" aria-valuemin={0} aria-valuemax={MIN_BACA_DETIK} aria-valuenow={Math.min(detik, MIN_BACA_DETIK)}>
                <div className="h-full bg-biologi transition-[width] duration-1000 ease-linear" style={{ width: `${cukup ? 100 : persenBaca}%` }} />
              </div>
            </div>
            <button type="button" onClick={mulai} disabled={!cukup || !bank} className="tombol tombol-utama min-h-11 shrink-0 px-3.5 text-[15px]">
              <Ikon nama="bendera" size={18} />
              {!bank ? 'Soal disiapkan' : !cukup ? `Terbuka ${fmt(sisa)}` : draf ? `Lanjutkan soal (${terjawabDraf(draf)}/${draf.soal.length})` : 'Mulai sesi soal'}
            </button>
          </div>
        </div>
        {pesanMasuk && <p className="mx-auto max-w-6xl px-3 pb-2 text-sm font-semibold text-merah-tua sm:px-6">{pesanMasuk}</p>}
      </div>

      <div className="relative min-h-0 flex-1 bg-white">
        {!termuat && (
          <div className="absolute inset-0 grid place-items-center bg-paper" role="status">
            <p className="font-display text-lg font-semibold text-ink-soft">Memuat materi {c.judul}...</p>
          </div>
        )}
        <iframe
          key={c.id}
          src={materiUrl(c)}
          title={`Materi ${c.judul}`}
          className="h-full w-full border-0"
          onLoad={() => setTermuat(true)}
        />
      </div>

      <div className="hidden border-t-2 border-garis bg-paper md:block">
        <p className="mx-auto max-w-6xl px-6 py-2 text-[13px] text-ink-2">
          Setelah membaca, kerjakan {JUMLAH_SOAL} soal ({KOMPOSISI.OSK} OSK, {KOMPOSISI.OSP} OSP, {KOMPOSISI.OSN} OSN). Nilai minimal {NILAI_LULUS} membuka petak berikutnya.{' '}
          <a href={materiUrl(c)} target="_blank" rel="noreferrer" className="font-semibold underline underline-offset-2">Buka materi di tab baru</a>
        </p>
      </div>
    </div>
  )
}
