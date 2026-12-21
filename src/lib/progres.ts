import { COURSES, type Course, type Mapel } from './kurikulum'
import type { Attempt, CourseProgress } from './backend'
import { NILAI_LULUS } from './aturan'

export const MIN_BACA_DETIK = 180

export const kosong = (courseId: string): CourseProgress => ({
  courseId,
  readSeconds: 0,
  bestScore: null,
  passed: false,
  passedAt: null,
  attempts: 0,
  updatedAt: new Date(0).toISOString(),
})

export type StatusCourse = 'terkunci' | 'terbuka' | 'lulus'

export function statusCourse(c: Course, progress: Record<string, CourseProgress>): StatusCourse {
  if (progress[c.id]?.passed) return 'lulus'
  if (c.index === 0) return 'terbuka'
  return progress[COURSES[c.index - 1].id]?.passed ? 'terbuka' : 'terkunci'
}

/** Course aktif: yang pertama belum lulus (atau terakhir jika semua lulus). */
export function courseAktif(progress: Record<string, CourseProgress>): Course {
  return COURSES.find((c) => !progress[c.id]?.passed) ?? COURSES[COURSES.length - 1]
}

export function bintang(skor: number | null | undefined): number {
  if (skor == null || skor < NILAI_LULUS) return 0
  if (skor === 100) return 3
  if (skor >= 90) return 2
  return 1
}

const tgl = (iso: string) => {
  const d = new Date(iso)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

/** Hari beruntun berlatih (ada percobaan kuis), dihitung sampai hari ini atau kemarin. */
export function hariBeruntun(attempts: Attempt[], sekarang = new Date()): number {
  const hari = new Set(attempts.map((a) => tgl(a.createdAt)))
  const d = new Date(sekarang)
  if (!hari.has(tgl(d.toISOString()))) d.setDate(d.getDate() - 1)
  let n = 0
  while (hari.has(tgl(d.toISOString()))) {
    n++
    d.setDate(d.getDate() - 1)
  }
  return n
}

export interface Ringkasan {
  lulus: number
  total: number
  persen: number
  bintang: number
  rataRata: number | null
  percobaan: number
  menitBaca: number
  beruntun: number
  perMapel: Record<Mapel, { lulus: number; total: number }>
}

export function ringkasan(progress: Record<string, CourseProgress>, attempts: Attempt[]): Ringkasan {
  const perMapel = { Fisika: { lulus: 0, total: 0 }, Kimia: { lulus: 0, total: 0 }, Biologi: { lulus: 0, total: 0 }, IPBA: { lulus: 0, total: 0 } }
  let lulus = 0, b = 0, detik = 0
  const nilai: number[] = []
  for (const c of COURSES) {
    const p = progress[c.id]
    perMapel[c.mapel].total++
    if (p?.passed) { lulus++; perMapel[c.mapel].lulus++ }
    if (p?.bestScore != null) nilai.push(p.bestScore)
    b += bintang(p?.bestScore)
    detik += p?.readSeconds ?? 0
  }
  return {
    lulus,
    total: COURSES.length,
    persen: Math.round((lulus / COURSES.length) * 100),
    bintang: b,
    rataRata: nilai.length ? Math.round(nilai.reduce((x, y) => x + y, 0) / nilai.length) : null,
    percobaan: attempts.length,
    menitBaca: Math.floor(detik / 60),
    beruntun: hariBeruntun(attempts),
    perMapel,
  }
}

export function gelar(persen: number): string {
  if (persen >= 100) return 'Juara myOSN'
  if (persen >= 75) return 'Calon Peraih Medali'
  if (persen >= 50) return 'Pejuang OSP'
  if (persen >= 25) return 'Pejuang OSK'
  if (persen > 0) return 'Penjelajah'
  return 'Pemula'
}
