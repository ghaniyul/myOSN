/**
 * Draf sesi soal yang belum dikumpulkan. Disimpan di browser perangkat ini (localStorage),
 * baik di mode lokal maupun online, supaya jawaban tidak hilang saat tab tertutup.
 */
import type { SoalSesi } from './soal'

export interface Draf {
  /** Id soal beserta urutan opsi yang tampil. */
  soal: { id: string; o: number[] }[]
  jawaban: (number | null)[]
  ke: number
  /** Detik yang sudah terpakai saat halaman terbuka. */
  terpakai: number
  disimpan: string
  /** Data tambahan, misalnya jumlah petak yang dicakup simulasi. */
  meta?: Record<string, number>
}

const kunci = (uid: string, nama: string) => `myosn:draf:${uid}:${nama}`

export function muatDraf(uid: string | undefined, nama: string): Draf | null {
  if (!uid) return null
  try {
    const raw = localStorage.getItem(kunci(uid, nama))
    if (!raw) return null
    const d = JSON.parse(raw) as Draf
    if (!Array.isArray(d.soal) || !Array.isArray(d.jawaban) || d.soal.length !== d.jawaban.length) return null
    return d
  } catch {
    return null
  }
}

export function simpanDraf(uid: string | undefined, nama: string, sesi: SoalSesi[], jawaban: (number | null)[], ke: number, terpakai: number, meta?: Record<string, number>) {
  if (!uid) return
  const d: Draf = {
    soal: sesi.map((s) => ({ id: s.id, o: s.urutanOpsi })),
    jawaban,
    ke,
    terpakai: Math.max(0, Math.round(terpakai)),
    disimpan: new Date().toISOString(),
    meta,
  }
  try {
    localStorage.setItem(kunci(uid, nama), JSON.stringify(d))
  } catch {
    // Penyimpanan penuh atau diblokir: sesi tetap jalan, hanya tidak bisa dilanjutkan nanti.
  }
}

export function hapusDraf(uid: string | undefined, nama: string) {
  if (!uid) return
  try {
    localStorage.removeItem(kunci(uid, nama))
  } catch {
    /* abaikan */
  }
}

export const terjawabDraf = (d: Draf) => d.jawaban.filter((j) => j !== null).length
