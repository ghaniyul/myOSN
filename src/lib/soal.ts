import { KOMPOSISI, OPSI_KOMPLEKS, OPSI_SEBAB, type Level } from './aturan'

export { JUMLAH_SOAL, KOMPOSISI, NILAI_LULUS, OPSI_KOMPLEKS, OPSI_SEBAB, type Level } from './aturan'

/**
 * pg: pilihan ganda biasa, 4 opsi yang diacak.
 * kompleks: memilih pernyataan (1) sampai (4), memakai OPSI_KOMPLEKS.
 * sebab: pernyataan (di `teks`) SEBAB `alasan`, memakai OPSI_SEBAB.
 */
export type TipeSoal = 'pg' | 'kompleks' | 'sebab'

export interface Soal {
  id: string
  level: Level
  tipe?: TipeSoal
  teks: string
  /** Hanya untuk tipe pg. */
  opsi?: string[]
  /** Empat pernyataan bernomor untuk tipe kompleks. */
  pernyataan?: string[]
  /** Alasan untuk tipe sebab. */
  alasan?: string
  kunci: number
  pembahasan: string
  gambar?: { file: string; alt: string }
}

export interface BankSoal {
  id: string
  judul: string
  soal: Soal[]
}

/** Soal yang tampil di satu sesi: opsi sudah diacak, `kunci` menunjuk posisi baru. */
export interface SoalSesi extends Soal {
  tipe: TipeSoal
  opsi: string[]
  urutanOpsi: number[]
}


const muat = import.meta.glob<BankSoal>('../data/soal/*.json', { import: 'default' })

export async function muatBank(courseId: string): Promise<BankSoal | null> {
  const loader = muat[`../data/soal/${courseId}.json`]
  return loader ? loader() : null
}

export const adaBank = (courseId: string) => `../data/soal/${courseId}.json` in muat

function acak<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Ubah satu soal bank menjadi soal sesi dengan urutan opsi tertentu. */
export function jadikanSesi(s: Soal, urutan?: number[]): SoalSesi {
  const tipe = s.tipe ?? 'pg'
  if (tipe !== 'pg') {
    // Opsi baku punya urutan tetap, jadi tidak diacak.
    const opsi = tipe === 'kompleks' ? OPSI_KOMPLEKS : OPSI_SEBAB
    return { ...s, tipe, opsi, urutanOpsi: opsi.map((_, i) => i) }
  }
  const asli = s.opsi ?? []
  const urutanOpsi = urutan && urutan.length === asli.length ? urutan : acak(asli.map((_, i) => i))
  return { ...s, tipe, urutanOpsi, opsi: urutanOpsi.map((i) => asli[i]), kunci: urutanOpsi.indexOf(s.kunci) }
}

export function susunSesi(bank: BankSoal): SoalSesi[] {
  const hasil: SoalSesi[] = []
  for (const level of ['OSK', 'OSP', 'OSN'] as Level[]) {
    const pilih = acak(bank.soal.filter((s) => s.level === level)).slice(0, KOMPOSISI[level])
    for (const s of pilih) hasil.push(jadikanSesi(s))
  }
  return hasil
}

/** Susun ulang sesi dari draf: daftar id soal beserta urutan opsinya. Null jika ada soal yang hilang. */
export function pulihkanSesi(soalById: Map<string, Soal>, daftar: { id: string; o: number[] }[]): SoalSesi[] | null {
  const hasil: SoalSesi[] = []
  for (const d of daftar) {
    const s = soalById.get(d.id)
    if (!s) return null
    hasil.push(jadikanSesi(s, d.o))
  }
  return hasil
}

export { acak }

export function hitungNilai(sesi: SoalSesi[], jawaban: (number | null)[]) {
  const benar = sesi.reduce((n, s, i) => n + (jawaban[i] === s.kunci ? 1 : 0), 0)
  return { benar, total: sesi.length, nilai: Math.round((benar / sesi.length) * 100) }
}

export const gambarUrl = (file: string) => `${import.meta.env.BASE_URL}soal/gambar/${file}`
