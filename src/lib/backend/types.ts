export type Peran = 'siswa' | 'pembina'

export interface Profil {
  id: string
  nama: string
  email: string
  peran: Peran
  /** 'k1' sampai 'k10' untuk karakter bawaan, data URL untuk foto unggahan, null untuk bawaan otomatis. */
  avatar: string | null
}

export interface CourseProgress {
  courseId: string
  readSeconds: number
  bestScore: number | null
  passed: boolean
  passedAt: string | null
  attempts: number
  updatedAt: string
}

export interface Attempt {
  id: string
  courseId: string
  score: number
  correct: number
  total: number
  durationS: number
  createdAt: string
}

export interface DataBelajar {
  progress: Record<string, CourseProgress>
  attempts: Attempt[]
}

export interface RekapSiswa {
  profil: Profil
  progress: CourseProgress[]
  lastActive: string | null
}

/** Satu baris papan peringkat. Tidak memuat email. */
export interface BarisPeringkat {
  id: string
  nama: string
  avatar: string | null
  /** Total detik membaca materi ditambah durasi sesi soal. */
  detik: number
  /** Jumlah petak yang sudah lulus. */
  lulus: number
}

export interface HasilDaftar {
  profil: Profil | null
  perluKonfirmasi: boolean
}

export interface Backend {
  mode: 'lokal' | 'online'
  getSession(): Promise<Profil | null>
  signUp(nama: string, email: string, password: string): Promise<HasilDaftar>
  signIn(email: string, password: string): Promise<Profil>
  signOut(): Promise<void>
  loadData(userId: string): Promise<DataBelajar>
  saveProgress(userId: string, p: CourseProgress): Promise<void>
  addAttempt(userId: string, a: Omit<Attempt, 'id' | 'createdAt'>): Promise<Attempt>
  listRekap(): Promise<RekapSiswa[]>
  ubahProfil(userId: string, data: { nama: string; avatar: string | null }): Promise<Profil>
  listPeringkat(): Promise<BarisPeringkat[]>
}

export class BackendError extends Error {}
