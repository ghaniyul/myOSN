import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { backend, type BarisPeringkat } from '../lib/backend'
import { pesanGalat, useApp } from '../lib/appKonteks'
import { durasiPanjang, levelDari } from '../lib/avatar'
import { COURSES } from '../lib/kurikulum'
import Avatar from '../components/Avatar'
import Ikon from '../components/Ikon'
import Maskot from '../components/Maskot'

type Urut = 'durasi' | 'level'
const MEDALI = [
  { warna: '#ffc53d', tua: '#b88400', latar: '#fff6d6', label: 'Juara 1', tinggi: 'h-28 sm:h-32' },
  { warna: '#b9c3cf', tua: '#5d6b7a', latar: '#eef2f6', label: 'Juara 2', tinggi: 'h-20 sm:h-24' },
  { warna: '#e39a5c', tua: '#9a5520', latar: '#fff1e6', label: 'Juara 3', tinggi: 'h-14 sm:h-16' },
]

export default function Peringkat() {
  const { profil, data, mode } = useApp()
  const [baris, setBaris] = useState<BarisPeringkat[] | null>(null)
  const [galat, setGalat] = useState<string | null>(null)
  const [urut, setUrut] = useState<Urut>('durasi')
  const [podium, setPodium] = useState<HTMLElement | null>(null)

  const muat = useCallback(async () => {
    setGalat(null)
    try {
      setBaris(await backend.listPeringkat())
    } catch (e) {
      setGalat(pesanGalat(e))
    }
  }, [])
  useEffect(() => {
    void muat()
  }, [muat])

  // Baris milik sendiri memakai data terbaru di perangkat ini, karena waktu baca baru dikirim berkala.
  const urutan = useMemo(() => {
    if (!baris || !profil) return []
    const prog = Object.values(data.progress)
    const saya: BarisPeringkat = {
      id: profil.id,
      nama: profil.nama,
      avatar: profil.avatar,
      detik: prog.reduce((n, p) => n + p.readSeconds, 0) + data.attempts.reduce((n, a) => n + a.durationS, 0),
      lulus: prog.filter((p) => p.passed).length,
    }
    const ada = baris.some((b) => b.id === profil.id)
    const gabung = baris.map((b) => (b.id === profil.id ? { ...saya, detik: Math.max(b.detik, saya.detik), lulus: Math.max(b.lulus, saya.lulus) } : b))
    if (!ada && profil.peran === 'siswa') gabung.push(saya)
    return gabung.sort((a, b) => (urut === 'durasi' ? b.detik - a.detik || b.lulus - a.lulus : b.lulus - a.lulus || b.detik - a.detik) || a.nama.localeCompare(b.nama, 'id'))
  }, [baris, profil, data, urut])

  useGSAP(
    () => {
      if (!podium || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap.fromTo(podium.querySelectorAll('[data-tiang]'), { scaleY: 0 }, { scaleY: 1, transformOrigin: 'bottom', duration: 0.6, ease: 'back.out(1.6)', stagger: 0.12 })
      gsap.fromTo(podium.querySelectorAll('[data-juara]'), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'back.out(2)', stagger: 0.12, delay: 0.2 })
    },
    { dependencies: [podium, urut, urutan.length] },
  )

  if (!profil) return null
  const posisiSaya = urutan.findIndex((b) => b.id === profil.id)
  const tiga = urutan.slice(0, 3)
  // Susunan podium: juara 2 di kiri, juara 1 di tengah, juara 3 di kanan.
  const podiumUrut = [tiga[1], tiga[0], tiga[2]].map((b, i) => (b ? { b, peringkat: [2, 1, 3][i] } : null))

  return (
    <div className="mx-auto max-w-4xl px-4 pb-24 pt-6 sm:px-6 md:pt-10">
      <header className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <p className="font-tangan text-lg font-semibold text-[#b88400]">siapa paling rajin minggu ini?</p>
          <h1 className="font-display text-[clamp(2rem,5vw,2.8rem)] font-extrabold leading-tight">Papan peringkat</h1>
          <p className="mt-2 max-w-2xl text-ink-2">
            Waktu belajar dihitung dari lama membaca materi ditambah lama mengerjakan sesi soal. Level adalah nomor petak yang sedang kamu kerjakan dari {COURSES.length} petak.
          </p>
        </div>
        <div role="radiogroup" aria-label="Urutkan papan peringkat" className="flex gap-1 rounded-2xl border-2 border-garis bg-white p-1">
          {([['durasi', 'Waktu belajar'], ['level', 'Level']] as [Urut, string][]).map(([v, l]) => (
            <button
              key={v}
              type="button"
              role="radio"
              aria-checked={urut === v}
              onClick={() => setUrut(v)}
              className={`min-h-10 rounded-xl px-3.5 font-display text-sm font-bold transition-colors ${urut === v ? 'bg-jingga text-white shadow-[0_3px_0_#d95f05]' : 'text-ink-2 hover:bg-paper'}`}
            >
              {l}
            </button>
          ))}
        </div>
      </header>

      {mode === 'lokal' && (
        <p className="mt-4 flex items-start gap-2 rounded-xl border-2 border-garis bg-paper px-3 py-2 text-sm text-ink-2">
          <Ikon nama="perangkat" size={18} className="mt-0.5 shrink-0" />
          Mode perangkat ini: papan peringkat hanya berisi akun yang pernah masuk di browser ini. Hubungkan Supabase supaya semua siswa tampil bersama.
        </p>
      )}

      {galat && (
        <div className="mt-6 grid justify-items-center gap-3 rounded-2xl border-2 border-merah bg-merah/10 p-5 text-center" role="alert">
          <p className="font-semibold text-merah-tua">{galat}</p>
          <button type="button" className="tombol" onClick={() => void muat()}><Ikon nama="ulang" size={18} /> Coba lagi</button>
        </div>
      )}

      {!galat && !baris && <p className="mt-10 text-center font-display text-lg font-semibold text-ink-soft" role="status">Memuat papan peringkat...</p>}

      {!galat && baris && (
        <>
          <section ref={setPodium} aria-label="Tiga besar" className="papan mt-6 overflow-hidden bg-[linear-gradient(180deg,#fff9e8,#ffffff)] px-3 pb-0 pt-6 sm:px-8">
            <ol className="grid grid-cols-3 items-end gap-2 sm:gap-5">
              {podiumUrut.map((p, i) => {
                if (!p) return <li key={i} aria-hidden="true" />
                const m = MEDALI[p.peringkat - 1]
                const lv = levelDari(p.b.lulus)
                const saya = p.b.id === profil.id
                return (
                  <li key={p.b.id} className="grid justify-items-center text-center">
                    <div data-juara className="grid justify-items-center gap-1 pb-2">
                      <span className="relative">
                        <Avatar avatar={p.b.avatar} uid={p.b.id} size={p.peringkat === 1 ? 92 : 72} className="border-[3px]" />
                        <span className="absolute -bottom-2 left-1/2 grid h-7 w-7 -translate-x-1/2 place-items-center rounded-full border-2 border-garis font-display text-sm font-extrabold text-white" style={{ background: m.tua }}>
                          {p.peringkat}
                        </span>
                      </span>
                      <span className="mt-2 max-w-full truncate px-1 font-display text-[15px] font-bold sm:text-base">{p.b.nama}{saya ? ' (kamu)' : ''}</span>
                      <span className="text-xs font-semibold text-ink-2">{urut === 'durasi' ? durasiPanjang(p.b.detik) : lv.tamat ? 'Tamat' : `Level ${lv.nomor}`}</span>
                    </div>
                    <div data-tiang className={`grid w-full place-items-start justify-center rounded-t-xl border-2 border-b-0 border-garis pt-2 ${m.tinggi}`} style={{ background: m.warna }}>
                      <span className="font-display text-xs font-extrabold uppercase tracking-wide" style={{ color: m.tua === '#5d6b7a' ? '#3c4855' : '#5b3a00' }}>{m.label}</span>
                    </div>
                  </li>
                )
              })}
            </ol>
          </section>

          {posisiSaya >= 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-3 rounded-2xl border-2 border-[#bfe9e3] bg-[#e3f7f4] px-4 py-3">
              <Avatar avatar={profil.avatar} uid={profil.id} size={44} />
              <p className="flex-1 font-semibold text-tosca-tua">
                Kamu di peringkat <b className="font-display text-lg">#{posisiSaya + 1}</b> dari {urutan.length} siswa.
              </p>
              <Link to="/profil" className="tombol min-h-10 px-3 py-1 text-sm"><Ikon nama="pensil" size={16} /> Ubah profil</Link>
            </div>
          )}

          {urutan.length === 0 ? (
            <div className="mt-8 grid justify-items-center gap-2 text-center">
              <Maskot size={110} gaya="sapa" />
              <p className="text-ink-2">Belum ada siswa di papan peringkat.</p>
            </div>
          ) : (
            <ol className="mt-4 grid gap-2" aria-label="Daftar peringkat">
              {urutan.map((b, i) => {
                const lv = levelDari(b.lulus)
                const saya = b.id === profil.id
                const m = MEDALI[i]
                return (
                  <li
                    key={b.id}
                    className={`grid grid-cols-[2.25rem_auto_1fr_auto] items-center gap-3 rounded-2xl border-2 px-3 py-2.5 ${saya ? 'border-tosca bg-[#f3fbfa] shadow-[0_3px_0_0_#0a8579]' : 'border-garis bg-white'}`}
                    aria-current={saya ? 'true' : undefined}
                  >
                    <span
                      className="grid h-9 w-9 place-items-center rounded-full border-2 border-garis font-display font-extrabold tabular-nums"
                      style={m ? { background: m.warna, color: '#3a2a00' } : { background: '#f4f1ea' }}
                    >
                      {i + 1}
                    </span>
                    <Avatar avatar={b.avatar} uid={b.id} size={46} />
                    <div className="min-w-0">
                      <p className="truncate font-display text-[1.05rem] font-bold">
                        {b.nama}
                        {saya && <span className="ml-1.5 rounded-md bg-tosca px-1.5 py-0.5 align-middle text-[11px] font-bold text-white">Kamu</span>}
                      </p>
                      <p className="text-xs font-semibold text-ink-soft">
                        {lv.tamat ? 'Semua petak tuntas' : `${b.lulus} petak lulus`}
                      </p>
                    </div>
                    <dl className="grid justify-items-end text-right">
                      <dt className="sr-only">Waktu belajar</dt>
                      <dd className={`flex items-center gap-1 font-display font-bold tabular-nums ${urut === 'durasi' ? 'text-[1.05rem]' : 'text-sm text-ink-2'}`}>
                        <Ikon nama="jam" size={15} /> {durasiPanjang(b.detik)}
                      </dd>
                      <dt className="sr-only">Level</dt>
                      <dd className={`font-display font-bold ${urut === 'level' ? 'text-[1.05rem] text-jingga-tua' : 'text-xs text-ink-soft'}`}>{lv.tamat ? 'Tamat' : `Level ${lv.nomor}`}</dd>
                    </dl>
                  </li>
                )
              })}
            </ol>
          )}
        </>
      )}
    </div>
  )
}
