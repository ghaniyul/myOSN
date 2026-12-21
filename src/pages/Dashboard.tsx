import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../lib/appKonteks'
import { BAB, BAB_WARNA, COURSES, getCourse, MAPEL_LIST, MAPEL_WARNA } from '../lib/kurikulum'
import { courseAktif, gelar, ringkasan } from '../lib/progres'
import { LENCANA } from '../lib/lencana'
import { NILAI_LULUS } from '../lib/soal'
import CountUp from '../components/rb/CountUp'
import AnimatedContent from '../components/rb/AnimatedContent'
import Maskot from '../components/Maskot'
import Ikon from '../components/Ikon'
import IkonBab from '../components/IkonBab'

const WARNA_LENCANA = ['#ff7a1a', '#12b3a3', '#ff5c9d', '#2f7ff0', '#8e5cf6', '#f2a900', '#1fa463', '#f0433b']

const fmtTanggal = (iso: string) =>
  new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
const fmtDurasi = (d: number) => `${Math.floor(d / 60)}m ${String(d % 60).padStart(2, '0')}d`

function Cincin({ persen }: { persen: number }) {
  const r = 52
  const k = 2 * Math.PI * r
  return (
    <div className="relative h-[150px] w-[150px] shrink-0">
      <svg viewBox="0 0 128 128" className="h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="64" cy="64" r={r} fill="#fff" stroke="#fff1e6" strokeWidth="13" />
        <circle cx="64" cy="64" r={r} fill="none" stroke="#ff7a1a" strokeWidth="13" strokeLinecap="round" strokeDasharray={k} strokeDashoffset={k * (1 - persen / 100)} className="transition-[stroke-dashoffset] duration-1000" />
      </svg>
      <div className="absolute inset-0 grid place-content-center text-center">
        <span className="font-display text-4xl font-extrabold leading-none text-jingga-tua"><CountUp to={persen} duration={1.2} trigger="load" />%</span>
        <span className="text-xs font-semibold text-ink-soft">perjalanan</span>
      </div>
    </div>
  )
}

function GrafikNilai({ nilai }: { nilai: { skor: number; label: string }[] }) {
  const W = 640, H = 220, pl = 34, pr = 12, pt = 14, pb = 28
  const n = nilai.length
  const x = (i: number) => pl + (n === 1 ? (W - pl - pr) / 2 : (i * (W - pl - pr)) / (n - 1))
  const y = (v: number) => pt + ((100 - v) * (H - pt - pb)) / 100
  const garis = nilai.map((v, i) => `${i ? 'L' : 'M'} ${x(i)} ${y(v.skor)}`).join(' ')
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={`Grafik nilai ${n} sesi terakhir: ${nilai.map((v) => v.skor).join(', ')}`}>
      {[0, 20, 40, 60, 80, 100].map((v) => (
        <g key={v}>
          <line x1={pl} x2={W - pr} y1={y(v)} y2={y(v)} stroke={v === NILAI_LULUS ? '#f0433b' : '#1f2a44'} strokeOpacity={v === NILAI_LULUS ? 0.9 : 0.12} strokeWidth={v === NILAI_LULUS ? 2 : 1} strokeDasharray={v === NILAI_LULUS ? '6 5' : undefined} />
          <text x={pl - 6} y={y(v) + 4} textAnchor="end" fontSize="11" fill="#66718c" fontWeight={600}>{v}</text>
        </g>
      ))}
      <text x={W - pr} y={y(NILAI_LULUS) - 6} textAnchor="end" fontSize="11" fill="#c1251f" fontWeight={700}>batas lulus 80</text>
      <path d={garis} fill="none" stroke="#2f7ff0" strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round" />
      {nilai.map((v, i) => (
        <circle key={i} cx={x(i)} cy={y(v.skor)} r={6} fill={v.skor >= NILAI_LULUS ? '#ffc53d' : '#fff'} stroke="#2f7ff0" strokeWidth={3}>
          <title>{`${v.label}: ${v.skor}`}</title>
        </circle>
      ))}
    </svg>
  )
}

export default function Dashboard() {
  const { profil, data } = useApp()
  const r = ringkasan(data.progress, data.attempts)
  const aktif = courseAktif(data.progress)
  const semuaLulus = r.lulus === r.total
  const didapat = useMemo(() => new Set(LENCANA.filter((l) => l.dapat(data.progress, data.attempts)).map((l) => l.id)), [data])
  const terakhir = data.attempts.slice(-15)
  const riwayat = [...data.attempts].reverse().slice(0, 10)

  const perBab = useMemo(
    () =>
      Object.keys(BAB).map(Number).map((b) => {
        const cs = COURSES.filter((c) => c.bab === b)
        return { bab: b, nama: BAB[b], total: cs.length, lulus: cs.filter((c) => data.progress[c.id]?.passed).length }
      }),
    [data.progress],
  )

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 md:pt-10">
      <section className="papan grid gap-5 p-5 sm:p-7 md:grid-cols-[auto_1fr_auto] md:items-center">
        <Cincin persen={r.persen} />
        <div>
          <p className="font-semibold text-ink-soft">Pencapaian {profil?.nama}</p>
          <h1 className="font-display text-[clamp(1.9rem,4vw,2.8rem)] font-bold leading-tight">{gelar(r.persen)}</h1>
          <p className="mt-1 text-ink-2">
            {r.lulus} dari {r.total} petak lulus · {r.bintang} dari {r.total * 3} bintang
          </p>
          <Link to={`/course/${aktif.id}`} className="tombol tombol-utama mt-4">
            {semuaLulus ? 'Buka petak terakhir' : `Lanjut ke petak ${aktif.index + 1}: ${aktif.judul}`}
          </Link>
        </div>
        <Maskot size={130} gaya="sapa" className="hidden justify-self-end md:block" />
      </section>

      <AnimatedContent distance={40} duration={0.6} className="mt-6">
        <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {[
            { label: 'Rata-rata nilai terbaik', nilai: r.rataRata, akhiran: '', ikon: 'sempurna' as const, kosong: 'Belum ada', warna: '#0fa596', muda: '#e3f7f4' },
            { label: 'Sesi soal dikerjakan', nilai: r.percobaan, akhiran: '', ikon: 'bendera' as const, warna: '#ff7a1a', muda: '#fff1e6' },
            { label: 'Hari beruntun', nilai: r.beruntun, akhiran: ' hari', ikon: 'api' as const, warna: '#f0408a', muda: '#ffe8f1' },
            { label: 'Waktu membaca', nilai: r.menitBaca, akhiran: ' menit', ikon: 'buku' as const, warna: '#2f7ff0', muda: '#e2eeff' },
            { label: 'Lencana', nilai: didapat.size, akhiran: ` / ${LENCANA.length}`, ikon: 'mahkota' as const, warna: '#8e5cf6', muda: '#efe7ff' },
          ].map((s) => (
            <div key={s.label} className="flex flex-col gap-2 rounded-2xl p-3.5" style={{ background: s.muda }}>
              <dt className="flex items-center gap-2 text-[13px] font-bold text-ink-2">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl text-white" style={{ background: s.warna }}><Ikon nama={s.ikon} size={17} /></span>
                {s.label}
              </dt>
              <dd className="font-display text-2xl font-extrabold">
                {s.nilai == null ? <span className="text-lg text-ink-soft">{s.kosong}</span> : <><CountUp to={s.nilai} duration={1} />{s.akhiran}</>}
              </dd>
            </div>
          ))}
        </dl>
      </AnimatedContent>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
        <AnimatedContent distance={40} duration={0.6}>
          <section className="papan-datar p-4 sm:p-5">
            <h2 className="font-display text-xl font-bold">Nilai di {terakhir.length || 15} sesi soal terakhir</h2>
            <p className="text-sm text-ink-soft">Titik kuning berarti lulus. Garis merah adalah batas lulus.</p>
            {terakhir.length ? (
              <div className="mt-3">
                <GrafikNilai nilai={terakhir.map((a) => ({ skor: a.score, label: `Petak ${(getCourse(a.courseId)?.index ?? 0) + 1}, ${fmtTanggal(a.createdAt)}` }))} />
              </div>
            ) : (
              <p className="mt-4 rounded-xl bg-paper p-4 text-ink-2">
                Belum ada sesi soal. Baca materi di petak {aktif.index + 1}, kerjakan soalnya, dan nilaimu muncul di sini.
              </p>
            )}
          </section>
        </AnimatedContent>

        <AnimatedContent distance={40} duration={0.6} delay={0.08}>
          <section className="papan-datar p-4 sm:p-5">
            <h2 className="font-display text-xl font-bold">Progres per mata pelajaran</h2>
            <ul className="mt-4 grid gap-4">
              {MAPEL_LIST.map((m) => {
                const v = r.perMapel[m]
                const persen = v.total ? Math.round((v.lulus / v.total) * 100) : 0
                return (
                  <li key={m}>
                    <div className="flex justify-between text-sm font-semibold">
                      <span>{m === 'IPBA' ? 'Bumi dan Antariksa' : m}</span>
                      <span>{v.lulus}/{v.total} petak</span>
                    </div>
                    <div className="mt-1.5 h-4 overflow-hidden rounded-full border-2 border-garis bg-white" role="progressbar" aria-label={`Progres ${m}`} aria-valuenow={persen} aria-valuemin={0} aria-valuemax={100}>
                      <div className="h-full transition-[width] duration-700" style={{ width: `${persen}%`, background: MAPEL_WARNA[m].utama }} />
                    </div>
                  </li>
                )
              })}
            </ul>
          </section>
        </AnimatedContent>
      </div>

      <AnimatedContent distance={40} duration={0.6} className="mt-8">
        <section>
          <h2 className="font-display text-2xl font-bold">Perjalanan per bab silabus</h2>
          <ol className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {perBab.map((b) => {
              const selesai = b.lulus === b.total
              return (
                <li key={b.bab} className="flex items-center gap-3 rounded-2xl border-2 px-3 py-2.5" style={{ borderColor: selesai ? BAB_WARNA[b.bab].utama : '#e3e8f1', background: selesai ? BAB_WARNA[b.bab].muda : '#fff' }}>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full" style={{ background: BAB_WARNA[b.bab].muda, boxShadow: `inset 0 0 0 2.5px ${BAB_WARNA[b.bab].utama}` }}>
                    <IkonBab bab={b.bab} size={28} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-bold"><span style={{ color: BAB_WARNA[b.bab].teks }}>Bab {b.bab}</span> · {b.nama}</span>
                    <span className="mt-1.5 flex gap-1" aria-label={`${b.lulus} dari ${b.total} petak lulus`}>
                      {Array.from({ length: b.total }, (_, i) => (
                        <span key={i} className="h-2 flex-1 rounded-full" style={{ background: i < b.lulus ? BAB_WARNA[b.bab].utama : '#e9eef7' }} />
                      ))}
                    </span>
                  </span>
                  <span className="text-sm font-extrabold" style={{ color: BAB_WARNA[b.bab].teks }}>{b.lulus}/{b.total}</span>
                </li>
              )
            })}
          </ol>
        </section>
      </AnimatedContent>

      <AnimatedContent distance={40} duration={0.6} className="mt-8">
        <section>
          <h2 className="font-display text-2xl font-bold">Lencana</h2>
          <p className="text-sm text-ink-soft">{didapat.size} dari {LENCANA.length} lencana sudah kamu kumpulkan.</p>
          <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {LENCANA.map((l, i) => {
              const ok = didapat.has(l.id)
              const warna = WARNA_LENCANA[i % WARNA_LENCANA.length]
              return (
                <li
                  key={l.id}
                  className={`flex flex-col items-center gap-2 rounded-2xl border-2 p-3.5 text-center ${ok ? 'bg-white' : 'border-dashed border-garis bg-paper/60'}`}
                  style={ok ? { borderColor: warna, boxShadow: `0 4px 0 ${warna}33` } : undefined}
                >
                  <span className="grid h-12 w-12 place-items-center rounded-full" style={ok ? { background: warna, color: '#fff' } : { background: '#e9eef7', color: '#a9b4c8' }}>
                    <Ikon nama={ok ? l.ikon : 'gembok'} size={22} />
                  </span>
                  <span className={`font-display font-bold leading-tight ${ok ? '' : 'text-ink-soft'}`}>{l.nama}</span>
                  <span className="text-xs leading-snug text-ink-soft">{l.syarat}</span>
                </li>
              )
            })}
          </ul>
        </section>
      </AnimatedContent>

      <AnimatedContent distance={40} duration={0.6} className="mt-8">
        <section className="papan-datar overflow-hidden">
          <h2 className="border-b-2 border-garis px-4 py-3 font-display text-xl font-bold">Riwayat sesi soal</h2>
          {riwayat.length ? (
            <div className="overflow-x-auto" data-lenis-prevent>
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead className="bg-paper text-ink-soft">
                  <tr>
                    <th className="px-4 py-2 font-semibold">Petak</th>
                    <th className="px-4 py-2 font-semibold">Nilai</th>
                    <th className="px-4 py-2 font-semibold">Benar</th>
                    <th className="px-4 py-2 font-semibold">Durasi</th>
                    <th className="px-4 py-2 font-semibold">Waktu</th>
                  </tr>
                </thead>
                <tbody>
                  {riwayat.map((a) => {
                    const c = getCourse(a.courseId)
                    const lulus = a.score >= NILAI_LULUS
                    return (
                      <tr key={a.id} className="border-t border-ink/10">
                        <td className="px-4 py-2.5 font-semibold">
                          {c ? <Link to={`/course/${c.id}`} className="underline-offset-2 hover:underline">{c.index + 1}. {c.judul}</Link> : a.courseId}
                        </td>
                        <td className="px-4 py-2.5">
                          <span className={`rounded-lg px-2 py-0.5 font-display font-bold ${lulus ? 'bg-[#dcf5e8] text-[#0d6a3d]' : 'bg-merah/12 text-merah-tua'}`}>{a.score}</span>
                        </td>
                        <td className="px-4 py-2.5">{a.correct}/{a.total}</td>
                        <td className="px-4 py-2.5">{fmtDurasi(a.durationS)}</td>
                        <td className="px-4 py-2.5 text-ink-soft">{fmtTanggal(a.createdAt)}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="p-4 text-ink-2">Riwayat masih kosong. Sesi soal pertamamu akan tercatat di sini.</p>
          )}
        </section>
      </AnimatedContent>
    </div>
  )
}
