import { getCourse, type Mapel } from './kurikulum'
import { jumlahSimulasi, SIMULASI, SKOR_SIMULASI, type ModeSimulasi } from './aturan'
import { acak, jadikanSesi, muatBank, pulihkanSesi, type Level, type Soal, type SoalSesi } from './soal'

const LEVEL: Level[] = ['OSK', 'OSP', 'OSN']
export const courseDariSoal = (id: string) => getCourse(id.split('-')[0])

async function muatSemua(courseIds: string[]): Promise<Soal[]> {
  const bank = await Promise.all(courseIds.map((id) => muatBank(id)))
  return bank.flatMap((b) => b?.soal ?? [])
}

/**
 * Susun soal simulasi dari petak-petak terpilih. Tiap tingkat diambil bergiliran dari setiap petak
 * supaya bab tersebar. Kalau satu tingkat kurang, kekurangannya diisi dari tingkat lain.
 */
export async function susunSimulasi(mode: ModeSimulasi, courseIds: string[]): Promise<SoalSesi[]> {
  const semua = await muatSemua(courseIds)
  if (!semua.length) throw new Error('Belum ada soal di cakupan ini.')
  const dipakai = new Set<string>()
  const ambil = (level: Level, n: number): Soal[] => {
    const perCourse = new Map<string, Soal[]>()
    for (const s of semua) {
      if (s.level !== level || dipakai.has(s.id)) continue
      const k = s.id.split('-')[0]
      perCourse.set(k, [...(perCourse.get(k) ?? []), s])
    }
    const antre = acak([...perCourse.values()].map((l) => acak(l)))
    const hasil: Soal[] = []
    while (hasil.length < n && antre.some((l) => l.length)) {
      for (const l of antre) {
        const s = l.pop()
        if (s && hasil.length < n) {
          hasil.push(s)
          dipakai.add(s.id)
        }
      }
    }
    return hasil
  }
  const komposisi = SIMULASI[mode].komposisi
  const perLevel: Record<Level, Soal[]> = { OSK: [], OSP: [], OSN: [] }
  for (const lv of LEVEL) perLevel[lv] = ambil(lv, komposisi[lv])
  let kurang = jumlahSimulasi(mode) - LEVEL.reduce((n, lv) => n + perLevel[lv].length, 0)
  // Isi kekurangan dari tingkat terdekat yang masih punya soal.
  const cadangan: Record<Level, Level[]> = { OSK: ['OSP', 'OSN'], OSP: ['OSK', 'OSN'], OSN: ['OSP', 'OSK'] }
  for (const lv of LEVEL) {
    for (const lain of cadangan[lv]) {
      if (kurang <= 0) break
      const tambah = ambil(lain, kurang)
      perLevel[lain].push(...tambah)
      kurang -= tambah.length
    }
  }
  return LEVEL.flatMap((lv) => perLevel[lv].map((s) => jadikanSesi(s)))
}

export async function pulihkanSimulasi(daftar: { id: string; o: number[] }[]): Promise<SoalSesi[] | null> {
  const ids = [...new Set(daftar.map((d) => d.id.split('-')[0]))]
  const semua = await muatSemua(ids)
  return pulihkanSesi(new Map(semua.map((s) => [s.id, s])), daftar)
}

export interface Rincian { benar: number; total: number }
export interface SkorSimulasi {
  benar: number
  salah: number
  kosong: number
  total: number
  skor: number
  maks: number
  perMapel: Partial<Record<Mapel, Rincian>>
  perTipe: Record<SoalSesi['tipe'], Rincian>
  perLevel: Record<Level, Rincian>
}

export function hitungSkorSimulasi(sesi: SoalSesi[], jawaban: (number | null)[]): SkorSimulasi {
  const r: SkorSimulasi = {
    benar: 0, salah: 0, kosong: 0, total: sesi.length, skor: 0, maks: sesi.length * SKOR_SIMULASI.benar,
    perMapel: {},
    perTipe: { pg: { benar: 0, total: 0 }, kompleks: { benar: 0, total: 0 }, sebab: { benar: 0, total: 0 } },
    perLevel: { OSK: { benar: 0, total: 0 }, OSP: { benar: 0, total: 0 }, OSN: { benar: 0, total: 0 } },
  }
  sesi.forEach((s, i) => {
    const j = jawaban[i]
    const ok = j === s.kunci
    if (j === null) r.kosong++
    else if (ok) r.benar++
    else r.salah++
    const mapel = courseDariSoal(s.id)?.mapel
    if (mapel) {
      const m = (r.perMapel[mapel] ??= { benar: 0, total: 0 })
      m.total++
      if (ok) m.benar++
    }
    r.perTipe[s.tipe].total++
    r.perLevel[s.level].total++
    if (ok) {
      r.perTipe[s.tipe].benar++
      r.perLevel[s.level].benar++
    }
  })
  r.skor = r.benar * SKOR_SIMULASI.benar + r.salah * SKOR_SIMULASI.salah + r.kosong * SKOR_SIMULASI.kosong
  return r
}

export interface RiwayatSimulasi {
  id: string
  mode: ModeSimulasi
  tanggal: string
  skor: number
  maks: number
  benar: number
  salah: number
  kosong: number
  total: number
  durasiS: number
  cakupan: number
}

const kunciRiwayat = (uid: string) => `myosn:simulasi:${uid}`

export function muatRiwayatSimulasi(uid: string | undefined): RiwayatSimulasi[] {
  if (!uid) return []
  try {
    const d = JSON.parse(localStorage.getItem(kunciRiwayat(uid)) ?? '[]')
    return Array.isArray(d) ? d : []
  } catch {
    return []
  }
}

export function simpanRiwayatSimulasi(uid: string | undefined, r: RiwayatSimulasi) {
  if (!uid) return
  try {
    localStorage.setItem(kunciRiwayat(uid), JSON.stringify([r, ...muatRiwayatSimulasi(uid)].slice(0, 30)))
  } catch {
    /* penyimpanan penuh: riwayat tidak tersimpan */
  }
}
