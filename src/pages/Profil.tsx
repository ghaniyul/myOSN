import { useMemo, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { pesanGalat, useApp } from '../lib/appKonteks'
import { AVATAR, durasiPanjang, fotoKeDataUrl, infoAvatar, levelDari } from '../lib/avatar'
import { COURSES } from '../lib/kurikulum'
import Avatar from '../components/Avatar'
import Ikon from '../components/Ikon'

export default function Profil() {
  const { profil, data, ubahProfil, mode } = useApp()
  const [nama, setNama] = useState(profil?.nama ?? '')
  const [avatar, setAvatar] = useState<string | null>(profil?.avatar ?? null)
  const [menyimpan, setMenyimpan] = useState(false)
  const [pesan, setPesan] = useState<{ ok: boolean; teks: string } | null>(null)
  const berkas = useRef<HTMLInputElement>(null)

  const statistik = useMemo(() => {
    const prog = Object.values(data.progress)
    const detik = prog.reduce((n, p) => n + p.readSeconds, 0) + data.attempts.reduce((n, a) => n + a.durationS, 0)
    return { detik, level: levelDari(prog.filter((p) => p.passed).length) }
  }, [data])

  if (!profil) return null
  const foto = avatar?.startsWith('data:image/') ? avatar : null
  const berubah = nama.trim() !== profil.nama || avatar !== profil.avatar
  const namaValid = nama.trim().length >= 2 && nama.trim().length <= 40

  async function pilihFoto(file: File | undefined) {
    if (!file) return
    setPesan(null)
    try {
      setAvatar(await fotoKeDataUrl(file))
    } catch (e) {
      setPesan({ ok: false, teks: e instanceof Error ? e.message : 'Foto gagal diproses.' })
    } finally {
      if (berkas.current) berkas.current.value = ''
    }
  }

  async function simpan(e: FormEvent) {
    e.preventDefault()
    if (!namaValid || menyimpan) return
    setMenyimpan(true)
    setPesan(null)
    try {
      await ubahProfil(nama.trim(), avatar)
      setPesan({ ok: true, teks: 'Profil tersimpan.' })
    } catch (err) {
      setPesan({ ok: false, teks: pesanGalat(err) })
    } finally {
      setMenyimpan(false)
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-4 pb-24 pt-6 sm:px-6 md:pt-10">
      <p className="font-tangan text-lg font-semibold text-[#c73470]">tampil di papan peringkat</p>
      <h1 className="font-display text-[clamp(2rem,5vw,2.8rem)] font-extrabold leading-tight">Profil kamu</h1>

      <form onSubmit={simpan} className="mt-6 grid gap-6 lg:grid-cols-[300px_1fr]">
        <aside className="papan grid content-start justify-items-center gap-3 p-5 text-center" style={{ background: infoAvatar(avatar, profil.id).latar }}>
          <Avatar avatar={avatar} uid={profil.id} size={168} className="border-[3px] shadow-[var(--shadow-papan-kecil)]" />
          <p className="max-w-full truncate font-display text-2xl font-bold">{nama.trim() || 'Nama kamu'}</p>
          <p className="text-sm font-semibold text-ink-2">{infoAvatar(avatar, profil.id).nama}</p>
          <dl className="mt-1 grid w-full grid-cols-2 gap-2">
            <div className="rounded-xl border-2 border-garis bg-white px-2 py-2">
              <dt className="text-xs font-bold text-ink-soft">Level</dt>
              <dd className="font-display text-lg font-bold">{statistik.level.tamat ? 'Tamat' : `${statistik.level.nomor} dari ${COURSES.length}`}</dd>
            </div>
            <div className="rounded-xl border-2 border-garis bg-white px-2 py-2">
              <dt className="text-xs font-bold text-ink-soft">Waktu belajar</dt>
              <dd className="font-display text-lg font-bold">{durasiPanjang(statistik.detik)}</dd>
            </div>
          </dl>
          <Link to="/peringkat" className="tombol mt-1 w-full"><Ikon nama="piala" size={18} /> Lihat papan peringkat</Link>
        </aside>

        <div className="grid content-start gap-6">
          <section className="papan-datar p-4 sm:p-5">
            <label htmlFor="nama-profil" className="font-display text-lg font-bold">Nama tampilan</label>
            <input
              id="nama-profil"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              maxLength={40}
              autoComplete="nickname"
              className="mt-2 w-full rounded-xl border-2 border-garis bg-white px-3 py-2.5 text-[1.05rem] outline-none focus:border-tosca"
              aria-describedby="ket-nama"
            />
            <p id="ket-nama" className={`mt-1.5 text-sm ${namaValid || !nama ? 'text-ink-soft' : 'font-semibold text-merah-tua'}`}>
              {namaValid || !nama ? '2 sampai 40 karakter. Teman-temanmu melihat nama ini di papan peringkat.' : 'Nama harus 2 sampai 40 karakter.'}
            </p>
          </section>

          <section className="papan-datar p-4 sm:p-5" aria-labelledby="judul-avatar">
            <h2 id="judul-avatar" className="font-display text-lg font-bold">Pilih avatar</h2>
            <div role="radiogroup" aria-labelledby="judul-avatar" className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-6">
              {AVATAR.map((a) => {
                const aktif = avatar === a.id
                return (
                  <button
                    key={a.id}
                    type="button"
                    role="radio"
                    aria-checked={aktif}
                    aria-label={a.nama}
                    onClick={() => setAvatar(a.id)}
                    className={`group grid justify-items-center gap-1 rounded-2xl border-2 p-2 transition-[transform,border-color] duration-150 hover:-translate-y-0.5 ${aktif ? 'border-tosca bg-[#e3f7f4] shadow-[0_3px_0_0_#0a8579]' : 'border-garis bg-white'}`}
                  >
                    <span className="grid aspect-square w-full place-items-center rounded-xl" style={{ background: a.latar }}>
                      <img src={a.src} alt="" className="h-[90%] w-[90%] object-contain" draggable={false} />
                    </span>
                    <span className="text-xs font-bold">{a.nama}</span>
                  </button>
                )
              })}
              <button
                type="button"
                role="radio"
                aria-checked={!!foto}
                aria-label={foto ? 'Foto profil sendiri, ketuk untuk ganti foto' : 'Unggah foto profil sendiri'}
                onClick={() => berkas.current?.click()}
                className={`grid justify-items-center gap-1 rounded-2xl border-2 border-dashed p-2 transition-colors ${foto ? 'border-tosca bg-[#e3f7f4]' : 'border-ink/40 bg-paper hover:bg-white'}`}
              >
                <span className="grid aspect-square w-full place-items-center overflow-hidden rounded-xl bg-white text-ink-2">
                  {foto ? <img src={foto} alt="" className="h-full w-full object-cover" /> : <Ikon nama="kamera" size={30} />}
                </span>
                <span className="text-xs font-bold">{foto ? 'Ganti foto' : 'Unggah foto'}</span>
              </button>
            </div>
            <input ref={berkas} type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" tabIndex={-1} onChange={(e) => void pilihFoto(e.target.files?.[0])} />
            <p className="mt-3 text-sm text-ink-soft">
              Foto dipotong persegi dan diperkecil sebelum disimpan. Pakai foto yang sopan, karena teman-temanmu bisa melihatnya.
              {mode === 'lokal' && ' Di mode perangkat ini, profil hanya tersimpan di browser ini.'}
            </p>
          </section>

          <div className="flex flex-wrap items-center gap-3">
            <button type="submit" className="tombol tombol-utama" disabled={!berubah || !namaValid || menyimpan}>
              <Ikon nama="centang" size={18} /> {menyimpan ? 'Menyimpan...' : 'Simpan profil'}
            </button>
            {berubah && (
              <button type="button" className="tombol" onClick={() => { setNama(profil.nama); setAvatar(profil.avatar); setPesan(null) }}>
                Batalkan
              </button>
            )}
            <p aria-live="polite" className={`text-sm font-semibold ${pesan?.ok ? 'text-tosca-tua' : 'text-merah-tua'}`}>{pesan?.teks}</p>
          </div>
        </div>
      </form>
    </div>
  )
}
