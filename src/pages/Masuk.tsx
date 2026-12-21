import { useState, type FormEvent } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { pesanGalat, useApp } from '../lib/appKonteks'
import SplitText from '../components/rb/SplitText'
import Maskot from '../components/Maskot'
import Ikon from '../components/Ikon'
import { COURSES } from '../lib/kurikulum'
import { JUMLAH_SOAL } from '../lib/aturan'

type Tab = 'masuk' | 'daftar'
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export default function Masuk() {
  const { profil, masuk, daftar, mode } = useApp()
  const nav = useNavigate()
  const lokasi = useLocation()
  const [tab, setTab] = useState<Tab>('masuk')
  const [nama, setNama] = useState('')
  const [email, setEmail] = useState('')
  const [sandi, setSandi] = useState('')
  const [lihat, setLihat] = useState(false)
  const [proses, setProses] = useState(false)
  const [galat, setGalat] = useState<string | null>(null)
  const [info, setInfo] = useState<string | null>(null)

  const asal = (lokasi.state as { dari?: string } | null)?.dari ?? '/'
  if (profil) return <Navigate to={asal} replace />

  function ganti(t: Tab) {
    setTab(t)
    setGalat(null)
    setInfo(null)
  }

  async function kirim(e: FormEvent) {
    e.preventDefault()
    setGalat(null)
    setInfo(null)
    if (tab === 'daftar' && nama.trim().length < 2) return setGalat('Tulis nama kamu, minimal 2 huruf.')
    if (!EMAIL.test(email.trim())) return setGalat('Format email belum benar. Contoh: nama@email.com')
    if (sandi.length < 6) return setGalat('Kata sandi minimal 6 karakter.')
    setProses(true)
    try {
      if (tab === 'masuk') {
        await masuk(email, sandi)
        nav(asal, { replace: true })
      } else {
        const h = await daftar(nama, email, sandi)
        if (h.perluKonfirmasi) {
          setInfo(`Akun dibuat. Kami mengirim tautan konfirmasi ke ${email.trim()}. Klik tautan itu, lalu masuk di sini.`)
          setTab('masuk')
          setSandi('')
        } else nav('/', { replace: true })
      }
    } catch (err) {
      setGalat(pesanGalat(err))
    } finally {
      setProses(false)
    }
  }

  return (
    <div className="mx-auto grid min-h-dvh max-w-6xl items-center gap-8 px-4 py-8 sm:px-6 md:grid-cols-[1.1fr_1fr] md:gap-12 md:py-12">
      <section aria-labelledby="judul-masuk" className="order-1">
        <div className="mb-5 flex items-center gap-3">
          <span className="font-display text-3xl font-extrabold">
            <span className="text-tosca">my</span><span className="text-merah">O</span><span className="text-biru">S</span><span className="text-jingga">N</span>
          </span>
        </div>
        <SplitText
          tag="h1"
          text="Jalan menuju OSN, satu petak demi satu petak."
          className="font-display text-[clamp(2.1rem,5.2vw,3.6rem)] font-extrabold leading-[1.05]"
          splitType="words"
          effect="rise"
          trigger="load"
          delay={45}
          textAlign="left"
        />
        <p id="judul-masuk" className="mt-4 max-w-xl text-[1.05rem] leading-relaxed text-ink-2">
          Ada {COURSES.length} course IPA yang disusun mengikuti silabus OSN SMP. Di setiap petak kamu membaca materi, lalu
          mengerjakan {JUMLAH_SOAL} soal setara OSK, OSP, dan OSN. Raih nilai minimal 80 untuk membuka petak berikutnya.
        </p>
        <div className="mt-6 hidden items-end gap-4 md:flex">
          <Maskot size={190} gaya="sapa" />
          <ol className="mb-4 grid gap-2 text-sm font-semibold">
            {[
              { t: 'Baca materi minimal 3 menit', w: '#2f7ff0', m: '#e2eeff' },
              { t: 'Kerjakan soal', w: '#8e5cf6', m: '#efe7ff' },
              { t: 'Buka peta baru', w: '#ff7a1a', m: '#fff1e6' },
            ].map(({ t, w, m }, i) => (
              <li key={t} className="flex items-center gap-2.5 rounded-xl py-1.5 pl-1.5 pr-3" style={{ background: m }}>
                <span className="grid h-7 w-7 place-items-center rounded-lg font-display font-bold text-white" style={{ background: w }}>{i + 1}</span>
                {t}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="order-2 papan p-5 sm:p-7" aria-label={tab === 'masuk' ? 'Formulir masuk' : 'Formulir daftar'}>
        <div className="mb-1 flex items-center justify-between gap-3 md:hidden">
          <Maskot size={84} gaya="sapa" />
        </div>
        <div role="tablist" aria-label="Pilih masuk atau daftar" className="mb-6 grid grid-cols-2 gap-2 rounded-xl border-2 border-garis bg-paper p-1.5">
          {(['masuk', 'daftar'] as Tab[]).map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={tab === t}
              onClick={() => ganti(t)}
              className={`min-h-11 rounded-lg font-display text-lg font-semibold transition-colors ${tab === t ? 'bg-jingga text-white shadow-[0_3px_0_#d95f05]' : 'text-ink-2 hover:bg-paper-2'}`}
            >
              {t === 'masuk' ? 'Masuk' : 'Daftar'}
            </button>
          ))}
        </div>

        <form onSubmit={kirim} noValidate className="grid gap-4">
          {tab === 'daftar' && (
            <label className="grid gap-1.5">
              <span className="font-semibold">Nama lengkap</span>
              <input className="masukan" value={nama} onChange={(e) => setNama(e.target.value)} autoComplete="name" placeholder="Nama kamu" maxLength={60} />
            </label>
          )}
          <label className="grid gap-1.5">
            <span className="font-semibold">Email</span>
            <input className="masukan" type="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder="email@contoh.com" />
          </label>
          <label className="grid gap-1.5">
            <span className="font-semibold">Kata sandi</span>
            <span className="relative">
              <input
                className="masukan pr-14"
                type={lihat ? 'text' : 'password'}
                value={sandi}
                onChange={(e) => setSandi(e.target.value)}
                autoComplete={tab === 'masuk' ? 'current-password' : 'new-password'}
                placeholder={tab === 'masuk' ? 'Kata sandi kamu' : 'Minimal 6 karakter'}
              />
              <button
                type="button"
                onClick={() => setLihat((v) => !v)}
                className="absolute right-1.5 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-lg text-ink-soft hover:text-ink"
                aria-label={lihat ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                aria-pressed={lihat}
              >
                <Ikon nama={lihat ? 'mataTutup' : 'mata'} size={20} />
              </button>
            </span>
          </label>

          <div aria-live="polite" className="empty:hidden">
            {galat && <p className="rounded-xl border-2 border-merah bg-merah/10 px-3.5 py-2.5 text-sm font-semibold text-merah-tua">{galat}</p>}
            {info && <p className="rounded-xl border-2 border-biologi bg-biologi/10 px-3.5 py-2.5 text-sm font-semibold text-[#0f5235]">{info}</p>}
          </div>

          <button type="submit" className="tombol tombol-utama mt-1 w-full text-lg" disabled={proses}>
            {proses ? 'Sebentar...' : tab === 'masuk' ? 'Masuk ke peta' : 'Buat akun'}
          </button>
          <p className="text-center text-sm text-ink-soft">
            {tab === 'masuk' ? 'Belum punya akun? ' : 'Sudah punya akun? '}
            <button type="button" className="font-semibold text-ink underline underline-offset-4" onClick={() => ganti(tab === 'masuk' ? 'daftar' : 'masuk')}>
              {tab === 'masuk' ? 'Daftar di sini' : 'Masuk di sini'}
            </button>
          </p>
        </form>

        {mode === 'lokal' && (
          <p className="mt-5 flex gap-2 rounded-xl bg-paper px-3.5 py-3 text-[13px] leading-snug text-ink-2">
            <Ikon nama="perangkat" size={18} className="mt-0.5 shrink-0" />
            Mode perangkat: akun dan progres disimpan di browser ini saja. Gunakan perangkat dan browser yang sama setiap belajar.
          </p>
        )}
      </section>
    </div>
  )
}
