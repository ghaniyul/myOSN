import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { pesanGalat, useApp, type HasilKirim } from '../lib/appKonteks'
import { COURSES, getCourse, MAPEL_WARNA } from '../lib/kurikulum'
import { bintang, MIN_BACA_DETIK, statusCourse } from '../lib/progres'
import { hitungNilai, muatBank, NILAI_LULUS, pulihkanSesi, susunSesi, type Level, type SoalSesi } from '../lib/soal'
import { hapusDraf, muatDraf, simpanDraf, terjawabDraf } from '../lib/draf'
import { DaftarPembahasan, fmt, GridNomor, KartuSoal, usePintasanKuis, WARNA_LEVEL } from '../components/kuis/BagianKuis'
import ClickSpark, { type ClickSparkHandle } from '../components/rb/ClickSpark'
import HoldButton from '../components/rb/HoldButton'
import CountUp from '../components/rb/CountUp'
import AnimatedContent from '../components/rb/AnimatedContent'
import Maskot from '../components/Maskot'
import Ikon from '../components/Ikon'
import Terkunci from '../components/Terkunci'
import TidakAda from './TidakAda'


export default function Kuis() {
  const { id } = useParams()
  const c = getCourse(id)
  const { data } = useApp()
  if (!c) return <TidakAda />
  if (statusCourse(c, data.progress) === 'terkunci') return <Terkunci course={c} />
  const p = data.progress[c.id]
  if (!p?.passed && (p?.readSeconds ?? 0) < MIN_BACA_DETIK) {
    return <Navigate to={`/course/${c.id}`} replace state={{ pesan: 'Baca materinya minimal 3 menit dulu, lalu sesi soal terbuka.' }} />
  }
  return <SesiSoal key={c.id} courseId={c.id} />
}

function SesiSoal({ courseId }: { courseId: string }) {
  const c = getCourse(courseId)!
  const { kirimHasil, profil } = useApp()
  const uid = profil?.id
  const [sesi, setSesi] = useState<SoalSesi[] | null>(null)
  const [galatMuat, setGalatMuat] = useState<string | null>(null)
  const [jawaban, setJawaban] = useState<(number | null)[]>([])
  const [ke, setKe] = useState(0)
  const [periksa, setPeriksa] = useState(false)
  const [mengirim, setMengirim] = useState(false)
  const [galatKirim, setGalatKirim] = useState<string | null>(null)
  const [hasil, setHasil] = useState<{ h: HasilKirim; benar: number; total: number; nilai: number; durasi: number } | null>(null)
  const [detik, setDetik] = useState(0)
  const [dilanjutkan, setDilanjutkan] = useState<number | null>(null)
  const mulaiRef = useRef(Date.now())
  /** Sesi yang sedang boleh disimpan sebagai draf. Null saat sesi selesai atau sedang diganti. */
  const sesiAktif = useRef<SoalSesi[] | null>(null)
  const spark = useRef<ClickSparkHandle>(null)
  const kartu = useRef<HTMLDivElement>(null)
  const w = MAPEL_WARNA[c.mapel]

  const mulaiSesi = useCallback(
    async (baru = false) => {
      sesiAktif.current = null
      setSesi(null)
      setGalatMuat(null)
      try {
        const bank = await muatBank(courseId)
        if (!bank) throw new Error('Bank soal untuk course ini belum tersedia.')
        if (baru) hapusDraf(uid, courseId)
        const draf = baru ? null : muatDraf(uid, courseId)
        const pulih = draf ? pulihkanSesi(new Map(bank.soal.map((q) => [q.id, q])), draf.soal) : null
        const s = pulih ?? susunSesi(bank)
        sesiAktif.current = s
        setSesi(s)
        setJawaban(pulih && draf ? draf.jawaban : Array(s.length).fill(null))
        setKe(pulih && draf ? Math.min(Math.max(0, draf.ke), s.length - 1) : 0)
        setDilanjutkan(pulih && draf ? terjawabDraf(draf) : null)
        setPeriksa(false)
        setHasil(null)
        setGalatKirim(null)
        const terpakai = pulih && draf ? draf.terpakai : 0
        mulaiRef.current = Date.now() - terpakai * 1000
        setDetik(terpakai)
      } catch (e) {
        setGalatMuat(pesanGalat(e))
      }
    },
    [courseId, uid],
  )

  useEffect(() => {
    void mulaiSesi()
  }, [mulaiSesi])

  useEffect(() => {
    if (!sesi || hasil) return
    const iv = window.setInterval(() => setDetik(Math.floor((Date.now() - mulaiRef.current) / 1000)), 1000)
    return () => window.clearInterval(iv)
  }, [sesi, hasil])

  // Simpan draf setiap jawaban atau nomor berubah, tiap 10 detik, dan saat halaman disembunyikan.
  const sudahMenjawab = jawaban.some((j) => j !== null)
  const simpan = useCallback(() => {
    if (!sesi || hasil || !sudahMenjawab || sesiAktif.current !== sesi) return
    simpanDraf(uid, courseId, sesi, jawaban, ke, (Date.now() - mulaiRef.current) / 1000)
  }, [sesi, hasil, sudahMenjawab, uid, courseId, jawaban, ke])
  useEffect(() => {
    simpan()
  }, [simpan])
  useEffect(() => {
    if (!sesi || hasil) return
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
  }, [sesi, hasil, simpan])

  useGSAP(
    () => {
      if (!kartu.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap.fromTo(kartu.current, { opacity: 0, x: 24 }, { opacity: 1, x: 0, duration: 0.32, ease: 'power2.out' })
    },
    { dependencies: [ke, periksa, !!sesi] },
  )

  const pilih = useCallback(
    (i: number) => {
      setJawaban((j) => {
        const b = [...j]
        b[ke] = i
        return b
      })
    },
    [ke],
  )
  const pindah = useCallback((i: number) => {
    setPeriksa(false)
    setKe(i)
  }, [])

  usePintasanKuis(!!sesi && !hasil && !periksa, sesi?.[ke]?.opsi.length ?? 0, ke, sesi?.length ?? 0, pilih, pindah)

  async function kumpulkan() {
    if (!sesi || mengirim) return
    setMengirim(true)
    setGalatKirim(null)
    const { benar, total, nilai } = hitungNilai(sesi, jawaban)
    const durasi = Math.max(1, Math.round((Date.now() - mulaiRef.current) / 1000))
    try {
      const h = await kirimHasil(courseId, { nilai, benar, total, durasiS: durasi })
      sesiAktif.current = null
      hapusDraf(uid, courseId)
      setHasil({ h, benar, total, nilai, durasi })
    } catch (e) {
      setGalatKirim(pesanGalat(e))
    } finally {
      setMengirim(false)
    }
  }

  if (galatMuat) {
    return (
      <div className="mx-auto grid max-w-lg justify-items-center gap-4 px-4 py-16 text-center">
        <Maskot size={120} gaya="sedih" />
        <h1 className="font-display text-2xl font-bold">Soal belum bisa dimuat</h1>
        <p className="text-ink-2">{galatMuat}</p>
        <div className="flex gap-3">
          <button type="button" className="tombol tombol-utama" onClick={() => void mulaiSesi()}>Coba lagi</button>
          <Link to={`/course/${courseId}`} className="tombol">Kembali ke materi</Link>
        </div>
      </div>
    )
  }

  if (!sesi) {
    return (
      <div className="grid min-h-[50dvh] place-items-center" role="status">
        <p className="font-display text-lg font-semibold text-ink-soft">Menyiapkan soal untukmu...</p>
      </div>
    )
  }

  if (hasil) return <Hasil courseId={courseId} sesi={sesi} jawaban={jawaban} hasil={hasil} ulangi={() => void mulaiSesi(true)} />

  const kosong = jawaban.map((j, i) => (j === null ? i + 1 : 0)).filter(Boolean)

  return (
    <ClickSpark ref={spark} sparkColor={['#ffc53d', '#ff7a1a', '#12b3a3', '#2f7ff0']} sparkCount={10} sparkRadius={26} sparkSize={11} duration={480} disabled={false} className="min-h-full">
      <div className="mx-auto max-w-3xl px-4 pb-16 pt-5 sm:px-6 md:pt-8">
        <div className="flex items-center gap-3">
          <Link to={`/course/${courseId}`} className="tombol min-h-10 px-2.5 py-1 text-sm" aria-label="Kembali ke materi">
            <Ikon nama="kiri" size={18} />
          </Link>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold uppercase tracking-wide" style={{ color: w.teks }}>Sesi soal · Petak {c.index + 1}</p>
            <h1 className="truncate font-display text-xl font-bold leading-tight">{c.judul}</h1>
          </div>
          <p className="flex items-center gap-1 rounded-lg border-2 border-garis bg-white px-2 py-1 font-display font-semibold tabular-nums" aria-label={`Waktu berjalan ${fmt(detik)}`}>
            <Ikon nama="jam" size={16} /> {fmt(detik)}
          </p>
        </div>

        {dilanjutkan !== null && (
          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border-2 border-[#bfe9e3] bg-[#e3f7f4] px-3 py-2.5" role="status">
            <p className="flex-1 text-sm font-semibold text-tosca-tua">
              Sesi sebelumnya dilanjutkan: {dilanjutkan} dari {sesi.length} soal sudah kamu jawab.
            </p>
            <button type="button" className="tombol min-h-9 px-3 py-1 text-sm" onClick={() => setDilanjutkan(null)}>Oke</button>
            <button type="button" className="tombol min-h-9 px-3 py-1 text-sm" onClick={() => void mulaiSesi(true)}>
              <Ikon nama="ulang" size={16} /> Mulai dari awal
            </button>
          </div>
        )}

        <GridNomor sesi={sesi} jawaban={jawaban} ke={ke} aktif={!periksa} onPilih={pindah} />
        <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-ink-soft">
          <Ikon nama="perangkat" size={14} /> Jawaban tersimpan otomatis di perangkat ini. Kamu bisa menutup halaman dan melanjutkannya nanti.
        </p>

        {!periksa ? (
          <KartuSoal
            s={sesi[ke]}
            nomor={ke + 1}
            total={sesi.length}
            dipilih={jawaban[ke]}
            onPilih={pilih}
            onPindah={pindah}
            onPeriksa={() => setPeriksa(true)}
            kartuRef={kartu}
          />
        ) : (
          <div ref={kartu} className="papan mt-5 grid justify-items-center gap-4 p-5 text-center sm:p-8">
            <Maskot size={110} gaya="sapa" />
            <h2 className="font-display text-2xl font-bold">Siap dikumpulkan?</h2>
            {kosong.length ? (
              <p className="max-w-md text-ink-2">
                Masih ada {kosong.length} soal kosong: nomor {kosong.join(', ')}. Soal kosong dihitung salah.
              </p>
            ) : (
              <p className="max-w-md text-ink-2">Semua soal sudah kamu jawab. Nilai minimal {NILAI_LULUS} membuka petak berikutnya.</p>
            )}
            <HoldButton
              onHold={() => void kumpulkan()}
              holdTime={1100}
              disabled={mengirim}
              size="lg"
              backgroundColor="#0a8579"
              fillColor="#ff7a1a"
              textColor="#ffffff"
              fillTextColor="#ffffff"
              radius={12}
              doneLabel={mengirim ? 'Mengirim...' : 'Terkirim'}
              resetAfter={2500}
            >
              Tahan untuk kumpulkan
            </HoldButton>
            <p className="text-xs text-ink-soft">Tekan dan tahan tombol sampai penuh. Dengan papan ketik: fokus ke tombol lalu tahan Enter atau Spasi.</p>
            <div aria-live="polite">{galatKirim && <p className="rounded-xl border-2 border-merah bg-merah/10 px-3 py-2 text-sm font-semibold text-merah-tua">{galatKirim}</p>}</div>
            <button type="button" className="tombol" onClick={() => setPeriksa(false)}>Kembali ke soal</button>
          </div>
        )}
      </div>

    </ClickSpark>
  )
}

function Hasil({
  courseId, sesi, jawaban, hasil, ulangi,
}: {
  courseId: string
  sesi: SoalSesi[]
  jawaban: (number | null)[]
  hasil: { h: HasilKirim; benar: number; total: number; nilai: number; durasi: number }
  ulangi: () => void
}) {
  const c = getCourse(courseId)!
  const { h, benar, total, nilai, durasi } = hasil
  const nav = useNavigate()
  const spark = useRef<ClickSparkHandle>(null)
  const b = bintang(nilai)
  const akhir = c.index === COURSES.length - 1

  useEffect(() => {
    if (!h.lulus || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ids: number[] = []
    for (let i = 0; i < 14; i++) {
      ids.push(window.setTimeout(() => spark.current?.spark(window.innerWidth * (0.15 + Math.random() * 0.7), window.innerHeight * (0.15 + Math.random() * 0.45)), 250 + i * 140))
    }
    return () => ids.forEach((t) => window.clearTimeout(t))
  }, [h.lulus])

  const ringkasLevel = useMemo(() => {
    const r: Record<Level, { benar: number; total: number }> = { OSK: { benar: 0, total: 0 }, OSP: { benar: 0, total: 0 }, OSN: { benar: 0, total: 0 } }
    sesi.forEach((s, i) => {
      r[s.level].total++
      if (jawaban[i] === s.kunci) r[s.level].benar++
    })
    return r
  }, [sesi, jawaban])

  return (
    <ClickSpark ref={spark} sparkColor={['#ffc53d', '#ff7a1a', '#2f7ff0', '#12b3a3', '#ff5c9d']} sparkCount={14} sparkRadius={60} sparkSize={16} duration={900} shape="star" className="min-h-full">
      <div className="mx-auto max-w-3xl px-4 pb-16 pt-6 sm:px-6 md:pt-10">
        <section className={`papan grid gap-4 p-5 sm:grid-cols-[auto_1fr] sm:items-center sm:p-7 ${h.lulus ? 'bg-[#eefaf4]' : 'bg-[#fff1ef]'}`} aria-live="polite">
          <Maskot size={150} gaya={h.lulus ? 'lompat' : 'sedih'} className="justify-self-center" />
          <div className="text-center sm:text-left">
            <p className="font-semibold text-ink-soft">Petak {c.index + 1} · {c.judul}</p>
            <p className="sr-only">Nilai {nilai} dari 100</p>
            <p aria-hidden="true" className="mt-1 font-display text-[clamp(3.4rem,11vw,5rem)] font-bold leading-none">
              <CountUp to={nilai} duration={1.2} trigger="load" />
              <span className="text-2xl text-ink-soft"> / 100</span>
            </p>
            <h1 className="mt-2 font-display text-2xl font-bold">
              {h.lulus ? (h.lulusPertamaKali ? (akhir ? 'Kamu menaklukkan petak terakhir!' : 'Lulus! Petak berikutnya terbuka.') : 'Lulus lagi. Mantap!') : `Belum mencapai ${NILAI_LULUS}. Ayo coba lagi.`}
            </h1>
            <p className="mt-1 text-ink-2">
              {benar} dari {total} benar dalam {fmt(durasi)}.{h.rekorBaru && h.lulus ? ' Ini nilai terbaikmu di petak ini.' : ''}
            </p>
            {h.lulus && (
              <div className="mt-2 flex justify-center gap-1 sm:justify-start" aria-label={`${b} dari 3 bintang`}>
                {[0, 1, 2].map((k) => (
                  <Ikon key={k} nama="bintang" size={30} strokeWidth={2} className={k < b ? 'fill-kuning text-ink' : 'text-ink/25'} />
                ))}
              </div>
            )}
          </div>
        </section>

        <div className="mt-4 flex flex-wrap gap-3">
          {h.lulus && h.berikutnya && (
            <button type="button" className="tombol tombol-utama" onClick={() => nav(`/course/${h.berikutnya!.id}`)}>
              Lanjut ke petak {h.berikutnya.index + 1}
            </button>
          )}
          <button type="button" className={`tombol ${h.lulus ? '' : 'tombol-utama'}`} onClick={ulangi}>
            <Ikon nama="ulang" size={18} /> {h.lulus ? 'Latihan lagi' : 'Coba lagi dengan soal baru'}
          </button>
          {!h.lulus && <Link to={`/course/${courseId}`} className="tombol">Baca materi lagi</Link>}
          <Link to="/" className="tombol">Kembali ke peta</Link>
        </div>

        {h.lencanaBaru.length > 0 && (
          <AnimatedContent trigger="mount" distance={30} duration={0.6} delay={0.6} className="mt-6">
            <section className="papan-datar border-[#ffd77a] bg-[#fff6d6] p-4">
              <h2 className="font-display text-lg font-bold">Lencana baru</h2>
              <ul className="mt-2 flex flex-wrap gap-2">
                {h.lencanaBaru.map((l) => (
                  <li key={l.id} className="flex items-center gap-2 rounded-xl border-2 border-garis bg-white px-3 py-2 font-semibold">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-jingga text-white"><Ikon nama={l.ikon} size={18} /></span>
                    {l.nama}
                  </li>
                ))}
              </ul>
            </section>
          </AnimatedContent>
        )}

        <section className="mt-6 grid grid-cols-3 gap-2 sm:gap-3" aria-label="Hasil per tingkat">
          {(['OSK', 'OSP', 'OSN'] as Level[]).map((lv) => (
            <div key={lv} className="papan-datar p-3 text-center">
              <p className="text-xs font-bold" style={{ color: WARNA_LEVEL[lv] }}>{lv}</p>
              <p className="font-display text-2xl font-bold">{ringkasLevel[lv].benar}/{ringkasLevel[lv].total}</p>
            </div>
          ))}
        </section>

        <DaftarPembahasan sesi={sesi} jawaban={jawaban} />
      </div>
    </ClickSpark>
  )
}

