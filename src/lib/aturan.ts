export type Level = 'OSK' | 'OSP' | 'OSN'

export const KOMPOSISI: Record<Level, number> = { OSK: 20, OSP: 20, OSN: 10 }
export const JUMLAH_SOAL = KOMPOSISI.OSK + KOMPOSISI.OSP + KOMPOSISI.OSN
export const NILAI_LULUS = 80

/** Opsi baku soal pilihan ganda kompleks (memilih pernyataan 1 sampai 4). Urutannya tetap. */
export const OPSI_KOMPLEKS = [
  '(1), (2), dan (3) benar',
  '(1) dan (3) benar',
  '(2) dan (4) benar',
  'Hanya (4) yang benar',
  'Semua pernyataan benar',
]

/** Opsi baku soal sebab-akibat. Urutannya tetap. */
export const OPSI_SEBAB = [
  'Pernyataan benar, alasan benar, dan keduanya berhubungan sebab akibat',
  'Pernyataan benar, alasan benar, tetapi keduanya tidak berhubungan sebab akibat',
  'Pernyataan benar, alasan salah',
  'Pernyataan salah, alasan benar',
  'Pernyataan dan alasan keduanya salah',
]

/** Mode simulasi lomba. Aturan latihan myOSN, bukan juknis resmi. */
export type ModeSimulasi = 'OSK' | 'OSP' | 'OSN'
export const SIMULASI: Record<ModeSimulasi, { nama: string; menit: number; komposisi: Record<Level, number>; ket: string }> = {
  OSK: { nama: 'Simulasi OSK', menit: 90, komposisi: { OSK: 30, OSP: 10, OSN: 0 }, ket: 'Tingkat kabupaten/kota. Kebanyakan soal penerapan konsep.' },
  OSP: { nama: 'Simulasi OSP', menit: 120, komposisi: { OSK: 8, OSP: 24, OSN: 8 }, ket: 'Tingkat provinsi. Soal bertahap, data, dan gabungan konsep.' },
  OSN: { nama: 'Simulasi OSN', menit: 150, komposisi: { OSK: 0, OSP: 12, OSN: 18 }, ket: 'Tingkat nasional. Penalaran dalam dan konteks baru.' },
}
export const jumlahSimulasi = (m: ModeSimulasi) => SIMULASI[m].komposisi.OSK + SIMULASI[m].komposisi.OSP + SIMULASI[m].komposisi.OSN
export const SKOR_SIMULASI = { benar: 4, salah: -1, kosong: 0 }
