import { COURSES, type Mapel } from './kurikulum'
import type { Attempt, CourseProgress } from './backend'
import { NILAI_LULUS } from './aturan'
import { bintang, hariBeruntun } from './progres'

export interface Lencana {
  id: string
  nama: string
  syarat: string
  ikon: 'langkah' | 'sempurna' | 'bangkit' | 'kilat' | 'buku' | 'api' | 'peta' | 'mahkota' | 'atom' | 'tabung' | 'daun' | 'bintang'
  dapat: (p: Record<string, CourseProgress>, a: Attempt[]) => boolean
}

const lulusSemua = (mapel: Mapel) => (p: Record<string, CourseProgress>) =>
  COURSES.filter((c) => c.mapel === mapel).every((c) => p[c.id]?.passed)
const jumlahLulus = (p: Record<string, CourseProgress>) => COURSES.filter((c) => p[c.id]?.passed).length

export const LENCANA: Lencana[] = [
  { id: 'langkah-pertama', nama: 'Langkah Pertama', syarat: 'Lulus course pertama', ikon: 'langkah', dapat: (p) => jumlahLulus(p) >= 1 },
  { id: 'nilai-sempurna', nama: 'Nilai Sempurna', syarat: 'Mendapat nilai 100 di satu sesi soal', ikon: 'sempurna', dapat: (_p, a) => a.some((x) => x.score === 100) },
  {
    id: 'pantang-menyerah', nama: 'Pantang Menyerah', syarat: 'Lulus sebuah course setelah sempat gagal', ikon: 'bangkit',
    dapat: (_p, a) => {
      const gagal = new Set<string>()
      for (const x of a) {
        if (x.score < NILAI_LULUS) gagal.add(x.courseId)
        else if (gagal.has(x.courseId)) return true
      }
      return false
    },
  },
  { id: 'kilat', nama: 'Kilat', syarat: 'Lulus sesi soal dalam waktu kurang dari 25 menit', ikon: 'kilat', dapat: (_p, a) => a.some((x) => x.score >= NILAI_LULUS && x.durationS > 0 && x.durationS < 1500) },
  { id: 'kutu-buku', nama: 'Kutu Buku', syarat: 'Total waktu membaca materi 60 menit', ikon: 'buku', dapat: (p) => Object.values(p).reduce((n, x) => n + x.readSeconds, 0) >= 3600 },
  { id: 'beruntun-3', nama: 'Tiga Hari Beruntun', syarat: 'Berlatih soal 3 hari berturut-turut', ikon: 'api', dapat: (_p, a) => hariBeruntun(a) >= 3 },
  { id: 'beruntun-7', nama: 'Seminggu Penuh', syarat: 'Berlatih soal 7 hari berturut-turut', ikon: 'api', dapat: (_p, a) => hariBeruntun(a) >= 7 },
  { id: 'seperempat', nama: 'Seperempat Jalan', syarat: 'Lulus 14 course', ikon: 'peta', dapat: (p) => jumlahLulus(p) >= 14 },
  { id: 'setengah', nama: 'Setengah Jalan', syarat: 'Lulus 27 course', ikon: 'peta', dapat: (p) => jumlahLulus(p) >= 27 },
  { id: 'fisikawan', nama: 'Fisikawan Muda', syarat: 'Lulus semua course Fisika', ikon: 'atom', dapat: lulusSemua('Fisika') },
  { id: 'kimiawan', nama: 'Kimiawan Muda', syarat: 'Lulus semua course Kimia', ikon: 'tabung', dapat: lulusSemua('Kimia') },
  { id: 'biolog', nama: 'Biolog Muda', syarat: 'Lulus semua course Biologi', ikon: 'daun', dapat: lulusSemua('Biologi') },
  { id: 'astronom', nama: 'Pengamat Langit', syarat: 'Lulus semua course Bumi dan Antariksa', ikon: 'bintang', dapat: lulusSemua('IPBA') },
  { id: 'kolektor', nama: 'Kolektor Bintang', syarat: 'Kumpulkan 30 bintang', ikon: 'bintang', dapat: (p) => COURSES.reduce((n, c) => n + bintang(p[c.id]?.bestScore), 0) >= 30 },
  { id: 'juara', nama: 'Juara myOSN', syarat: 'Lulus seluruh 54 course', ikon: 'mahkota', dapat: (p) => jumlahLulus(p) === COURSES.length },
]

export const lencanaDidapat = (p: Record<string, CourseProgress>, a: Attempt[]) => LENCANA.filter((l) => l.dapat(p, a))
