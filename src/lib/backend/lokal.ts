import { sha256Hex } from '../sha256'
import { BackendError, type Attempt, type Backend, type BarisPeringkat, type CourseProgress, type DataBelajar, type Profil, type RekapSiswa } from './types'

interface AkunLokal {
  id: string
  nama: string
  email: string
  salt: string
  hash: string
  createdAt: string
  avatar?: string | null
}

const K_AKUN = 'myosn:akun'
const K_SESI = 'myosn:sesi'
const kProgress = (id: string) => `myosn:progress:${id}`
const kAttempt = (id: string) => `myosn:attempt:${id}`

function baca<T>(key: string, awal: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : awal
  } catch {
    return awal
  }
}

function tulis(key: string, nilai: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(nilai))
  } catch {
    throw new BackendError('Penyimpanan browser penuh atau diblokir. Coba izinkan penyimpanan situs ini.')
  }
}

function acak(n = 16) {
  const b = new Uint8Array(n)
  crypto.getRandomValues(b)
  return Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('')
}

const keProfil = (a: AkunLokal): Profil => ({ id: a.id, nama: a.nama, email: a.email, peran: 'siswa', avatar: a.avatar ?? null })
const rapiEmail = (e: string) => e.trim().toLowerCase()

export function buatBackendLokal(): Backend {
  const semuaAkun = () => baca<AkunLokal[]>(K_AKUN, [])

  return {
    mode: 'lokal',

    async getSession() {
      const id = baca<string | null>(K_SESI, null)
      const akun = semuaAkun().find((a) => a.id === id)
      return akun ? keProfil(akun) : null
    },

    async signUp(nama, email, password) {
      const e = rapiEmail(email)
      const akun = semuaAkun()
      if (akun.some((a) => a.email === e)) throw new BackendError('Email ini sudah terdaftar di perangkat ini. Silakan masuk.')
      const salt = acak()
      const baru: AkunLokal = {
        id: `lokal-${acak(8)}`,
        nama: nama.trim(),
        email: e,
        salt,
        hash: await sha256Hex(`${salt}:${password}`),
        createdAt: new Date().toISOString(),
      }
      tulis(K_AKUN, [...akun, baru])
      tulis(K_SESI, baru.id)
      return { profil: keProfil(baru), perluKonfirmasi: false }
    },

    async signIn(email, password) {
      const akun = semuaAkun().find((a) => a.email === rapiEmail(email))
      if (!akun || (await sha256Hex(`${akun.salt}:${password}`)) !== akun.hash) {
        throw new BackendError('Email atau kata sandi salah.')
      }
      tulis(K_SESI, akun.id)
      return keProfil(akun)
    },

    async signOut() {
      localStorage.removeItem(K_SESI)
    },

    async loadData(userId): Promise<DataBelajar> {
      return {
        progress: baca<Record<string, CourseProgress>>(kProgress(userId), {}),
        attempts: baca<Attempt[]>(kAttempt(userId), []),
      }
    },

    async saveProgress(userId, p) {
      const semua = baca<Record<string, CourseProgress>>(kProgress(userId), {})
      semua[p.courseId] = p
      tulis(kProgress(userId), semua)
    },

    async addAttempt(userId, a) {
      const semua = baca<Attempt[]>(kAttempt(userId), [])
      const baru: Attempt = { ...a, id: acak(8), createdAt: new Date().toISOString() }
      tulis(kAttempt(userId), [...semua, baru].slice(-500))
      return baru
    },

    async listRekap(): Promise<RekapSiswa[]> {
      return []
    },

    async ubahProfil(userId, data) {
      const akun = semuaAkun()
      const i = akun.findIndex((a) => a.id === userId)
      if (i < 0) throw new BackendError('Akun tidak ditemukan di perangkat ini.')
      akun[i] = { ...akun[i], nama: data.nama.trim(), avatar: data.avatar }
      tulis(K_AKUN, akun)
      return keProfil(akun[i])
    },

    // Mode lokal hanya mengenal akun yang pernah dibuat di browser ini.
    async listPeringkat(): Promise<BarisPeringkat[]> {
      return semuaAkun().map((a) => {
        const prog = Object.values(baca<Record<string, CourseProgress>>(kProgress(a.id), {}))
        const att = baca<Attempt[]>(kAttempt(a.id), [])
        return {
          id: a.id,
          nama: a.nama,
          avatar: a.avatar ?? null,
          detik: prog.reduce((n, p) => n + (p.readSeconds || 0), 0) + att.reduce((n, x) => n + (x.durationS || 0), 0),
          lulus: prog.filter((p) => p.passed).length,
        }
      })
    },
  }
}
