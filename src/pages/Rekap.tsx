import { useEffect, useMemo, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { backend, type RekapSiswa } from '../lib/backend'
import { pesanGalat, useApp } from '../lib/appKonteks'
import { COURSES } from '../lib/kurikulum'
import { courseAktif } from '../lib/progres'

export default function Rekap() {
  const { profil } = useApp()
  const [rows, setRows] = useState<RekapSiswa[] | null>(null)
  const [galat, setGalat] = useState<string | null>(null)
  const [cari, setCari] = useState('')

  useEffect(() => {
    if (profil?.peran !== 'pembina') return
    backend.listRekap().then(setRows).catch((e) => setGalat(pesanGalat(e)))
  }, [profil?.peran])

  const tampil = useMemo(() => {
    const q = cari.trim().toLowerCase()
    return (rows ?? [])
      .map((r) => {
        const map = Object.fromEntries(r.progress.map((p) => [p.courseId, p]))
        const lulus = r.progress.filter((p) => p.passed).length
        const nilai = r.progress.map((p) => p.bestScore).filter((v): v is number => v != null)
        return { ...r, lulus, aktif: courseAktif(map), rata: nilai.length ? Math.round(nilai.reduce((a, b) => a + b, 0) / nilai.length) : null }
      })
      .filter((r) => !q || r.profil.nama.toLowerCase().includes(q) || r.profil.email.toLowerCase().includes(q))
      .sort((a, b) => b.lulus - a.lulus || a.profil.nama.localeCompare(b.profil.nama))
  }, [rows, cari])

  if (profil?.peran !== 'pembina') return <Navigate to="/" replace />

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 md:pt-10">
      <h1 className="font-display text-3xl font-bold">Rekap siswa</h1>
      <p className="text-ink-2">Progres semua akun siswa yang terdaftar, diurutkan dari petak lulus terbanyak.</p>
      <label className="mt-4 block max-w-sm">
        <span className="sr-only">Cari siswa</span>
        <input className="masukan" placeholder="Cari nama atau email" value={cari} onChange={(e) => setCari(e.target.value)} />
      </label>
      {galat && <p className="mt-4 rounded-xl border-2 border-merah bg-merah/10 px-3 py-2 font-semibold text-merah-tua">{galat}</p>}
      {!rows && !galat && <p className="mt-6 text-ink-soft" role="status">Memuat data siswa...</p>}
      {rows && (
        <div className="mt-5 papan-datar overflow-x-auto" data-lenis-prevent>
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-paper text-ink-soft">
              <tr>
                <th className="px-4 py-2.5 font-semibold">Siswa</th>
                <th className="px-4 py-2.5 font-semibold">Petak lulus</th>
                <th className="px-4 py-2.5 font-semibold">Sedang di petak</th>
                <th className="px-4 py-2.5 font-semibold">Rata-rata nilai terbaik</th>
                <th className="px-4 py-2.5 font-semibold">Terakhir aktif</th>
              </tr>
            </thead>
            <tbody>
              {tampil.map((r) => (
                <tr key={r.profil.id} className="border-t border-ink/10">
                  <td className="px-4 py-3"><b>{r.profil.nama || 'Tanpa nama'}</b><br /><span className="text-ink-soft">{r.profil.email}</span></td>
                  <td className="px-4 py-3 font-display text-lg font-bold">{r.lulus}<span className="text-sm text-ink-soft">/{COURSES.length}</span></td>
                  <td className="px-4 py-3">{r.aktif.index + 1}. {r.aktif.judul}</td>
                  <td className="px-4 py-3">{r.rata ?? 'Belum ada'}</td>
                  <td className="px-4 py-3 text-ink-soft">{r.lastActive ? new Date(r.lastActive).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' }) : 'Belum pernah'}</td>
                </tr>
              ))}
              {!tampil.length && (
                <tr><td colSpan={5} className="px-4 py-6 text-center text-ink-2">{rows.length ? 'Tidak ada siswa yang cocok dengan pencarian.' : 'Belum ada siswa yang mendaftar.'}</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
