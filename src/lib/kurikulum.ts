import data from '../data/kurikulum.json'

export type Mapel = 'Fisika' | 'Kimia' | 'Biologi' | 'IPBA'

export interface Course {
  id: string
  bab: number
  judul: string
  mapel: Mapel
  file: string
  index: number
}

export const BAB: Record<number, string> = Object.fromEntries(
  Object.entries(data.bab).map(([k, v]) => [Number(k), v as string]),
)

export const COURSES: Course[] = data.course.map((c, index) => ({
  id: c.id,
  bab: c.bab,
  judul: c.judul,
  mapel: c.mapel as Mapel,
  file: c.file,
  index,
}))

const byId = new Map(COURSES.map((c) => [c.id, c]))
export const getCourse = (id: string | undefined) => (id ? byId.get(id) : undefined)

export const MAPEL_WARNA: Record<Mapel, { utama: string; muda: string; teks: string }> = {
  Fisika: { utama: '#2f7ff0', muda: '#e2eeff', teks: '#1450a8' },
  Kimia: { utama: '#8e5cf6', muda: '#efe7ff', teks: '#5326b8' },
  Biologi: { utama: '#1fa463', muda: '#dcf5e8', teks: '#0d6a3d' },
  IPBA: { utama: '#ff8a1f', muda: '#ffeedd', teks: '#9a4a00' },
}

export const MAPEL_LIST: Mapel[] = ['Fisika', 'Kimia', 'Biologi', 'IPBA']

export const materiUrl = (c: Course) => `${import.meta.env.BASE_URL}materi/${c.file}`

/** Nama pendek untuk label di peta. */
export const BAB_PENDEK: Record<number, string> = {
  1: 'Pengukuran',
  2: 'Zat dan Kalor',
  3: 'Energi',
  4: 'Gerak dan Gaya',
  5: 'Fluida',
  6: 'Gelombang',
  7: 'Optika',
  8: 'Listrik Magnet',
  9: 'Antariksa',
  10: 'Makhluk Hidup',
  11: 'Klasifikasi',
  12: 'Sel dan Organ',
  13: 'Ekologi',
  14: 'Tumbuhan',
  15: 'Organ Tubuh',
  16: 'Pewarisan Sifat',
  17: 'Bioteknologi',
}

/** Warna wilayah tiap bab di peta: garis tepi dan isian muda. Bab berurutan selalu beda warna. */
export const BAB_WARNA: Record<number, { utama: string; muda: string; teks: string }> = {
  1: { utama: '#f2a900', muda: '#fff3c9', teks: '#7a5500' },
  2: { utama: '#8e5cf6', muda: '#efe7ff', teks: '#5326b8' },
  3: { utama: '#ff7a1a', muda: '#ffe8d6', teks: '#a04600' },
  4: { utama: '#f0433b', muda: '#ffe2e0', teks: '#a8201a' },
  5: { utama: '#2f7ff0', muda: '#e0edff', teks: '#1450a8' },
  6: { utama: '#12b3a3', muda: '#d9f5f1', teks: '#08695f' },
  7: { utama: '#ff5c9d', muda: '#ffe2ee', teks: '#b01f5c' },
  8: { utama: '#5868f5', muda: '#e5e8ff', teks: '#2b37b0' },
  9: { utama: '#ff8a1f', muda: '#ffecd9', teks: '#9a4a00' },
  10: { utama: '#1fa463', muda: '#dcf5e8', teks: '#0d6a3d' },
  11: { utama: '#e04fb5', muda: '#fde3f4', teks: '#9c1c78' },
  12: { utama: '#6fb51f', muda: '#ecf8d9', teks: '#3f6b0b' },
  13: { utama: '#0f9fb8', muda: '#d8f3f8', teks: '#086273' },
  14: { utama: '#e3a300', muda: '#fff2c6', teks: '#755300' },
  15: { utama: '#f0433b', muda: '#ffe2e0', teks: '#a8201a' },
  16: { utama: '#2f7ff0', muda: '#e0edff', teks: '#1450a8' },
  17: { utama: '#12b3a3', muda: '#d9f5f1', teks: '#08695f' },
}
