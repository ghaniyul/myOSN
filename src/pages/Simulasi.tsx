import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { pesanGalat, useApp } from '../lib/appKonteks'
import { COURSES, MAPEL_LIST, MAPEL_WARNA } from '../lib/kurikulum'
import { jumlahSimulasi, SIMULASI, SKOR_SIMULASI, type ModeSimulasi } from '../lib/aturan'
import type { Level, SoalSesi } from '../lib/soal'
import { hapusDraf, muatDraf, simpanDraf, terjawabDraf } from '../lib/draf'
import {
  courseDariSoal, hitungSkorSimulasi, muatRiwayatSimulasi, pulihkanSimulasi, simpanRiwayatSimulasi, susunSimulasi,
  type RiwayatSimulasi, type SkorSimulasi,
} from '../lib/simulasi'
import { DaftarPembahasan, fmt, GridNomor, KartuSoal, usePintasanKuis, WARNA_LEVEL } from '../components/kuis/BagianKuis'
import HoldButton from '../components/rb/HoldButton'
import Maskot from '../components/Maskot'
import Ikon from '../components/Ikon'

const MODE: ModeSimulasi[] = ['OSK', 'OSP', 'OSN']
const WARNA_MODE: Record<ModeSimulasi, { utama: string; muda: string; bayang: string }> = {
  OSK: { utama: '#2f7ff0', muda: '#e2eeff', bayang: '#1b5fc4' },
  OSP: { utama: '#8e5cf6', muda: '#efe7ff', bayang: '#6a3fd0' },
  OSN: { utama: '#f0433b', muda: '#ffe9e7', bayang: '#c42a23' },
}
const namaDraf = (m: ModeSimulasi) => `sim-${m}`
const persen = (b: number, t: number) => (t ? Math.round((b / t) * 100) : 0)
const tanggal = (iso: string) => new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })

type Cakupan = 'lulus' | 'semua'
interface Jalan {
  mode: ModeSimulasi
  sesi: SoalSesi[]
  cakupan: number
  jawaban: (number | null)[]
  ke: number
  terpakai: number
}

export default function Simulasi() {
  const { profil, data } = useApp()
  const uid = profil?.id
  const lulus = useMemo(() => COURSES.filter((c) => data.progress[c.id]?.passed), [data.progress])
  const [cakupan, setCakupan] = useState<Cakupan>(lulus.length ? 'lulus' : 'semua')
  const [jalan, setJalan] = useState<Jalan | null>(null)
  const [hasil, setHasil] = useState<{ mode: ModeSimulasi; sesi: SoalSesi[]; jawaban: (number | null)[]; skor: SkorSimulasi; durasi: number } | null>(null)
  const [memuat, setMemuat] = useState<ModeSimulasi | null>(null)
  const [galat, setGalat] = useState<string | null>(null)
  const [versi, setVersi] = useState(0)

  async function mulai(mode: ModeSimulasi, lanjut: boolean) {
    setGalat(null)
    setMemuat(mode)
    try {
      const draf = lanjut ? muatDraf(uid, namaDraf(mode)) : null
      if (draf) {
        const sesi = await pulihkanSimulasi(draf.soal)
        if (sesi) {
          setJalan({ mode, sesi, cakupan: draf.meta?.cakupan ?? 0, jawaban: draf.jawaban, ke: Math.min(draf.ke, sesi.length - 1), terpakai: draf.terpakai })
          return
        }
      }
      hapusDraf(uid, namaDraf(mode))
      const ids = (cakupan === 'lulus' ? lulus : COURSES).map((c) => c.id)
      const sesi = await susunSimulasi(mode, ids)
      setJalan({ mode, sesi, cakupan: ids.length, jawaban: Array(sesi.length).fill(null), ke: 0, terpakai: 0 })
    } catch (e) {
      setGalat(pesanGalat(e))
    } finally {
      setMemuat(null)
    }
  }

  if (hasil) {
    return (
      <HasilSimulasi
        {...hasil}
        ulangi={() => { setHasil(null); void mulai(hasil.mode, false) }}
        kembali={() => setHasil(null)}
      />
    )
  }

  if (jalan) {
    return (
      <SesiSimulasi
        key={`${jalan.mode}-${jalan.sesi[0]?.id}`}
        jalan={jalan}
        uid={uid}
        keluar={() => { setJalan(null); setVersi((v) => v + 1) }}
        selesai={(h) => {
          simpanRiwayatSimulasi(uid, {
            id: crypto.randomUUID?.() ?? String(Date.now()),
            mode: h.mode, tanggal: new Date().toISOString(), skor: h.skor.skor, maks: h.skor.maks,
            benar: h.skor.benar, salah: h.skor.salah, kosong: h.skor.kosong, total: h.skor.total, durasiS: h.durasi, cakupan: jalan.cakupan,
          })
          setJalan(null)
          setHasil(h)
        }}
      />
    )
  }

  return <PilihSimulasi key={versi} uid={uid} lulus={lulus.length} cakupan={cakupan} setCakupan={setCakupan} mulai={mulai} memuat={memuat} galat={galat} />
}

function PilihSimulasi({
  uid, lulus, cakupan, setCakupan, mulai, memuat, galat,
}: {
  uid: string | undefined
  lulus: number
  cakupan: Cakupan
  setCakupan: (c: Cakupan) => void
  mulai: (m: ModeSimulasi, lanjut: boolean) => void
  memuat: ModeSimulasi | null
  galat: string | null
}) {
  const riwayat = useMemo(() => muatRiwayatSimulasi(uid), [uid])
  const draf = useMemo(() => Object.fromEntries(MODE.map((m) => [m, muatDraf(uid, namaDraf(m))])), [uid])

  return (
    <div className="mx-auto max-w-5xl px-4 pb-24 pt-6 sm:px-6 md:pt-10">
      <header className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <p className="font-tangan text-lg font-semibold text-[#c73470]">latihan seperti hari lomba</p>
          <h1 className="font-display text-[clamp(2rem,5vw,2.8rem)] font-extrabold leading-tight">Simulasi lomba</h1>
          <p className="mt-2 max-w-2xl text-ink-2">
            Soal diambil acak dari banyak bab dengan waktu terbatas. Hasilnya tidak mengubah progres peta, jadi bebas dicoba berulang kali.
          </p>
        </div>
        <Maskot size={110} gaya="sapa" className="hidden justify-self-end sm:block" />
      </header>

      <section className="papan-datar mt-6 p-4" aria-labelledby="judul-cakupan">
        <h2 id="judul-cakupan" className="font-display text-lg font-bold">Cakupan bab</h2>
        <div className="mt-3 grid gap-2 sm:grid-cols-2" role="radiogroup" aria-labelledby="judul-cakupan">
          {([
            { v: 'lulus' as Cakupan, judul: 'Bab yang sudah kamu lulusi', ket: lulus ? `${lulus} petak` : 'Belum ada petak yang lulus', mati: !lulus },
            { v: 'semua' as Cakupan, judul: 'Semua bab', ket: `${COURSES.length} petak, termasuk yang belum dipelajari`, mati: false },
          ]).map((o) => {
            const aktif = cakupan === o.v
            return (
              <button
                key={o.v}
                type="button"
                role="radio"
                aria-checked={aktif}
                disabled={o.mati}
                onClick={() => setCakupan(o.v)}
                className={`flex items-start gap-3 rounded-xl border-2 px-3 py-2.5 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${aktif ? 'border-tosca bg-[#e3f7f4]' : 'border-garis bg-white hover:bg-paper'}`}
              >
                <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 ${aktif ? 'border-tosca' : 'border-garis'}`}>
                  {aktif && <span className="h-2.5 w-2.5 rounded-full bg-tosca" />}
                </span>
                <span>
                  <span className="block font-bold">{o.judul}</span>
                  <span className="text-sm text-ink-soft">{o.ket}</span>
                </span>
              </button>
            )
          })}
        </div>
      </section>

      {galat && <p className="mt-4 rounded-xl border-2 border-merah bg-merah/10 px-3 py-2 text-sm font-semibold text-merah-tua" role="alert">{galat}</p>}

      <section className="mt-6 grid gap-4 md:grid-cols-3" aria-label="Pilih tingkat simulasi">
        {MODE.map((m) => {
          const a = SIMULASI[m]
          const w = WARNA_MODE[m]
          const d = draf[m]
          const sisa = d ? a.menit * 60 - d.terpakai : 0
          return (
            <article key={m} className="papan flex flex-col p-5" style={{ background: w.muda }}>
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-2xl font-extrabold" style={{ color: w.bayang }}>{a.nama}</h2>
                <span className="rounded-lg border-2 border-garis px-2 py-0.5 font-display text-sm font-bold text-white" style={{ background: w.utama }}>{m}</span>
              </div>
              <p className="mt-1 text-sm text-ink-2">{a.ket}</p>
              <dl className="mt-4 grid grid-cols-2 gap-2">
                <div className="rounded-xl border-2 border-garis bg-white px-3 py-2">
                  <dt className="text-xs font-bold text-ink-soft">Soal</dt>
                  <dd className="font-display text-xl font-bold">{jumlahSimulasi(m)}</dd>
                </div>
                <div className="rounded-xl border-2 border-garis bg-white px-3 py-2">
                  <dt className="text-xs font-bold text-ink-soft">Waktu</dt>
                  <dd className="font-display text-xl font-bold">{a.menit} menit</dd>
                </div>
              </dl>
              <p className="mt-3 flex flex-wrap gap-1.5 text-xs font-bold">
                {(['OSK', 'OSP', 'OSN'] as Level[]).filter((lv) => a.komposisi[lv]).map((lv) => (
                  <span key={lv} className="rounded-md bg-white px-2 py-0.5" style={{ color: WARNA_LEVEL[lv] }}>{a.komposisi[lv]} soal {lv}</span>
                ))}
              </p>
              <div className="mt-auto grid gap-2 pt-5">
                {d ? (
                  <>
                    <button type="button" className="tombol tombol-utama" disabled={!!memuat} onClick={() => mulai(m, true)}>
                      {memuat === m ? 'Menyiapkan...' : `Lanjutkan (${terjawabDraf(d)}/${d.soal.length}, sisa ${fmt(sisa)})`}
                    </button>
                    <button type="button" className="tombol" disabled={!!memuat} onClick={() => mulai(m, false)}>
                      <Ikon nama="ulang" size={16} /> Mulai baru
                    </button>
                  </>
                ) : (
                  <button type="button" className="tombol tombol-utama" disabled={!!memuat} onClick={() => mulai(m, false)}>
                    {memuat === m ? 'Menyiapkan soal...' : 'Mulai simulasi'}
                  </button>
                )}
              </div>
            </article>
          )
        })}
      </section>

      <section className="papan-datar mt-6 grid gap-1 bg-[#fff6d6] p-4 text-[15px]" aria-label="Aturan skor">
        <p className="font-display text-lg font-bold">Aturan skor</p>
        <p>
          Benar <b>+{SKOR_SIMULASI.benar}</b>, salah <b>{SKOR_SIMULASI.salah}</b>, kosong <b>{SKOR_SIMULASI.kosong}</b>. Jadi kalau benar-benar ragu, mengosongkan jawaban lebih aman daripada menebak.
        </p>
        <p className="text-sm text-ink-soft">
          Ini aturan latihan myOSN. Juknis resmi bisa berbeda tiap tahun. Waktu berhenti saat halaman ditutup, dan jawaban tersimpan di perangkat ini.
        </p>
      </section>

      <RiwayatTabel riwayat={riwayat} />
    </div>
  )
}

function RiwayatTabel({ riwayat }: { riwayat: RiwayatSimulasi[] }) {
  return (
    <section className="mt-8">
      <h2 className="font-display text-2xl font-bold">Riwayat simulasi</h2>
      {!riwayat.length ? (
        <p className="mt-2 text-ink-2">Belum ada simulasi. Hasil simulasimu akan tercatat di sini.</p>
      ) : (
        <div className="papan-datar mt-3 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-[15px]">
            <thead className="bg-paper text-xs font-bold uppercase tracking-wide text-ink-soft">
              <tr>
                <th className="px-3 py-2">Tanggal</th>
                <th className="px-3 py-2">Tingkat</th>
                <th className="px-3 py-2">Skor</th>
                <th className="px-3 py-2">Benar · Salah · Kosong</th>
                <th className="px-3 py-2">Waktu</th>
              </tr>
            </thead>
            <tbody>
              {riwayat.map((r) => (
                <tr key={r.id} className="border-t border-ink/10">
                  <td className="px-3 py-2">{tanggal(r.tanggal)}</td>
                  <td className="px-3 py-2 font-bold" style={{ color: WARNA_MODE[r.mode].bayang }}>{r.mode}</td>
                  <td className="px-3 py-2 font-display font-bold tabular-nums">{r.skor} / {r.maks}</td>
                  <td className="px-3 py-2 tabular-nums">{r.benar} · {r.salah} · {r.kosong}</td>
                  <td className="px-3 py-2 tabular-nums">{fmt(r.durasiS)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

function SesiSimulasi({
  jalan, uid, keluar, selesai,
}: {
  jalan: Jalan
  uid: string | undefined
  keluar: () => void
  selesai: (h: { mode: ModeSimulasi; sesi: SoalSesi[]; jawaban: (number | null)[]; skor: SkorSimulasi; durasi: number }) => void
}) {
  const { mode, sesi } = jalan
  const batas = SIMULASI[mode].menit * 60
  const w = WARNA_MODE[mode]
  const [jawaban, setJawaban] = useState(jalan.jawaban)
  const [ke, setKe] = useState(jalan.ke)
  const [periksa, setPeriksa] = useState(false)
  const [detik, setDetik] = useState(jalan.terpakai)
  const mulaiRef = useRef(Date.now() - jalan.terpakai * 1000)
  const aktif = useRef(true)
  const kartu = useRef<HTMLDivElement>(null)
  const sisa = Math.max(0, batas - detik)

  const terpakai = () => (Date.now() - mulaiRef.current) / 1000
  const simpan = useCallback(() => {
    if (!aktif.current) return
    simpanDraf(uid, namaDraf(mode), sesi, jawaban, ke, terpakai(), { cakupan: jalan.cakupan })
  }, [uid, mode, sesi, jawaban, ke, jalan.cakupan])

  const kumpulkan = useCallback(() => {
    if (!aktif.current) return
    aktif.current = false
    hapusDraf(uid, namaDraf(mode))
    selesai({ mode, sesi, jawaban, skor: hitungSkorSimulasi(sesi, jawaban), durasi: Math.min(batas, Math.max(1, Math.round(terpakai()))) })
  }, [uid, mode, sesi, jawaban, batas, selesai])

  useEffect(() => {
    const iv = window.setInterval(() => setDetik(Math.floor(terpakai())), 1000)
    return () => window.clearInterval(iv)
  }, [])

  // Waktu habis: kumpulkan otomatis.
  useEffect(() => {
    if (sisa <= 0) kumpulkan()
  }, [sisa, kumpulkan])

  useEffect(() => {
    simpan()
  }, [simpan])
  useEffect(() => {
    const iv = window.setInterval(simpan, 10_000)
    const sembunyi = () => document.visibilityState === 'hidden' && simpan()
    document.addEventListener('visibilitychange', sembunyi)
    window.addEventListener('pagehide', simpan)
    return () => {
      window.clearInterval(iv)
      document.removeEventListener('visibilitychange', sembunyi)
      window.removeEventListener('pagehide', simpan)
      simpan()
    }
  }, [simpan])

  useGSAP(
    () => {
      if (!kartu.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap.fromTo(kartu.current, { opacity: 0, x: 24 }, { opacity: 1, x: 0, duration: 0.32, ease: 'power2.out' })
    },
    { dependencies: [ke, periksa] },
  )

  const pilih = useCallback(
    (i: number) => setJawaban((j) => {
      const b = [...j]
      // Tekan pilihan yang sama sekali lagi untuk mengosongkan, karena jawaban salah bernilai minus.
      b[ke] = b[ke] === i ? null : i
      return b
    }),
    [ke],
  )
  const pindah = useCallback((i: number) => {
    setPeriksa(false)
    setKe(i)
  }, [])
  usePintasanKuis(!periksa, sesi[ke]?.opsi.length ?? 0, ke, sesi.length, pilih, pindah)

  const kosong = jawaban.map((j, i) => (j === null ? i + 1 : 0)).filter(Boolean)
  const genting = sisa <= 300

  return (
    <div className="mx-auto max-w-3xl px-4 pb-16 pt-5 sm:px-6 md:pt-8">
      <div className="flex items-center gap-3">
        <button type="button" className="tombol min-h-10 px-2.5 py-1 text-sm" onClick={() => { simpan(); aktif.current = false; keluar() }} aria-label="Simpan dan kembali ke pilihan simulasi">
          <Ikon nama="kiri" size={18} />
        </button>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold uppercase tracking-wide" style={{ color: w.bayang }}>Simulasi lomba · {jalan.cakupan} petak</p>
          <h1 className="truncate font-display text-xl font-bold leading-tight">{SIMULASI[mode].nama}</h1>
        </div>
        <p
          className={`flex items-center gap-1 rounded-lg border-2 px-2 py-1 font-display font-semibold tabular-nums ${genting ? 'border-merah bg-merah text-white' : 'border-garis bg-white'}`}
          aria-label={`Sisa waktu ${fmt(sisa)}`}
          title="Sisa waktu"
        >
          <Ikon nama="jam" size={16} /> {fmt(sisa)}
        </p>
      </div>
      {genting && <p className="sr-only" aria-live="assertive">Sisa waktu kurang dari lima menit.</p>}

      <GridNomor sesi={sesi} jawaban={jawaban} ke={ke} aktif={!periksa} onPilih={pindah} />
      <p className="mt-1 text-xs font-semibold text-ink-soft">
        Tekan pilihan yang sama sekali lagi untuk mengosongkan jawaban. Jawaban tersimpan otomatis.
      </p>

      {!periksa ? (
        <>
          <KartuSoal s={sesi[ke]} nomor={ke + 1} total={sesi.length} dipilih={jawaban[ke]} onPilih={pilih} onPindah={pindah} onPeriksa={() => setPeriksa(true)} kartuRef={kartu} />
          {courseDariSoal(sesi[ke].id) && (
            <p className="mt-2 text-xs text-ink-soft">Dari petak {courseDariSoal(sesi[ke].id)!.index + 1}: {courseDariSoal(sesi[ke].id)!.judul}</p>
          )}
        </>
      ) : (
        <div ref={kartu} className="papan mt-5 grid justify-items-center gap-4 p-5 text-center sm:p-8">
          <Maskot size={110} gaya="sapa" />
          <h2 className="font-display text-2xl font-bold">Siap dikumpulkan?</h2>
          <p className="max-w-md text-ink-2">
            {kosong.length
              ? `${kosong.length} soal masih kosong dan bernilai 0. Soal yang dijawab salah bernilai ${SKOR_SIMULASI.salah}.`
              : 'Semua soal sudah kamu jawab.'}{' '}
            Sisa waktu {fmt(sisa)}.
          </p>
          <HoldButton
            onHold={kumpulkan}
            holdTime={1100}
            size="lg"
            backgroundColor="#0a8579"
            fillColor="#ff7a1a"
            textColor="#ffffff"
            fillTextColor="#ffffff"
            radius={12}
            doneLabel="Terkirim"
            resetAfter={2500}
          >
            Tahan untuk kumpulkan
          </HoldButton>
          <p className="text-xs text-ink-soft">Tekan dan tahan tombol sampai penuh. Dengan papan ketik: fokus ke tombol lalu tahan Enter atau Spasi.</p>
          <button type="button" className="tombol" onClick={() => setPeriksa(false)}>Kembali ke soal</button>
        </div>
      )}
    </div>
  )
}

function Batang({ label, r, warna }: { label: string; r: { benar: number; total: number }; warna: string }) {
  const p = persen(r.benar, r.total)
  return (
    <li className="grid gap-1">
      <div className="flex items-baseline justify-between gap-2 text-sm">
        <span className="font-bold">{label}</span>
        <span className="tabular-nums text-ink-2">{r.benar}/{r.total} · {p}%</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full border-2 border-garis bg-white" role="img" aria-label={`${label}: ${p} persen benar`}>
        <div className="h-full" style={{ width: `${p}%`, background: warna }} />
      </div>
    </li>
  )
}

function HasilSimulasi({
  mode, sesi, jawaban, skor, durasi, ulangi, kembali,
}: {
  mode: ModeSimulasi
  sesi: SoalSesi[]
  jawaban: (number | null)[]
  skor: SkorSimulasi
  durasi: number
  ulangi: () => void
  kembali: () => void
}) {
  const w = WARNA_MODE[mode]
  const pBenar = persen(skor.benar, skor.total)
  const pSkor = Math.max(0, persen(skor.skor, skor.maks))
  const pesan = pSkor >= 75 ? 'Siap tempur! Pertahankan.' : pSkor >= 50 ? 'Sudah di jalur yang benar. Perkuat bab yang masih lemah.' : 'Masih perlu banyak latihan. Lihat pembahasan, lalu coba lagi.'
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="mx-auto max-w-3xl px-4 pb-16 pt-6 sm:px-6 md:pt-10">
      <section className="papan grid gap-4 p-5 sm:grid-cols-[auto_1fr] sm:items-center sm:p-7" style={{ background: w.muda }} aria-live="polite">
        <Maskot size={140} gaya={pSkor >= 50 ? 'lompat' : 'sedih'} className="justify-self-center" />
        <div className="text-center sm:text-left">
          <p className="font-semibold" style={{ color: w.bayang }}>{SIMULASI[mode].nama}</p>
          <p className="mt-1 font-display text-[clamp(3rem,10vw,4.4rem)] font-bold leading-none tabular-nums">
            {skor.skor}<span className="text-2xl text-ink-soft"> / {skor.maks}</span>
          </p>
          <h1 className="mt-2 font-display text-2xl font-bold">{pesan}</h1>
          <p className="mt-1 text-ink-2">
            {skor.benar} benar, {skor.salah} salah, {skor.kosong} kosong ({pBenar}% benar) dalam {fmt(durasi)}.
          </p>
        </div>
      </section>

      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" className="tombol tombol-utama" onClick={ulangi}><Ikon nama="ulang" size={18} /> Simulasi lagi</button>
        <button type="button" className="tombol" onClick={kembali}>Pilih tingkat lain</button>
        <Link to="/dashboard" className="tombol">Lihat pencapaian</Link>
      </div>

      <section className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="papan-datar p-4">
          <h2 className="font-display text-lg font-bold">Per mata pelajaran</h2>
          <ul className="mt-3 grid gap-3">
            {MAPEL_LIST.filter((m) => skor.perMapel[m]).map((m) => (
              <Batang key={m} label={m === 'IPBA' ? 'Bumi dan Antariksa' : m} r={skor.perMapel[m]!} warna={MAPEL_WARNA[m].utama} />
            ))}
          </ul>
        </div>
        <div className="papan-datar p-4">
          <h2 className="font-display text-lg font-bold">Per tipe dan tingkat soal</h2>
          <ul className="mt-3 grid gap-3">
            {skor.perTipe.pg.total > 0 && <Batang label="Pilihan ganda" r={skor.perTipe.pg} warna="#12b3a3" />}
            {skor.perTipe.kompleks.total > 0 && <Batang label="Pilihan ganda kompleks" r={skor.perTipe.kompleks} warna="#8e5cf6" />}
            {skor.perTipe.sebab.total > 0 && <Batang label="Sebab akibat" r={skor.perTipe.sebab} warna="#ff7a1a" />}
            {(['OSK', 'OSP', 'OSN'] as Level[]).filter((lv) => skor.perLevel[lv].total).map((lv) => (
              <Batang key={lv} label={`Soal ${lv}`} r={skor.perLevel[lv]} warna={WARNA_LEVEL[lv]} />
            ))}
          </ul>
        </div>
      </section>

      <DaftarPembahasan sesi={sesi} jawaban={jawaban} label={(s) => { const c = courseDariSoal(s.id); return c ? `Petak ${c.index + 1}: ${c.judul}` : null }} />
    </div>
  )
}
