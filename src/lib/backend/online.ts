import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { BackendError, type Attempt, type Backend, type BarisPeringkat, type CourseProgress, type Peran, type Profil, type RekapSiswa } from './types'

interface BarisProgress {
  user_id: string
  course_id: string
  read_seconds: number
  best_score: number | null
  passed: boolean
  passed_at: string | null
  attempts: number
  updated_at: string
}

interface BarisAttempt {
  id: number
  user_id: string
  course_id: string
  score: number
  correct: number
  total: number
  duration_s: number
  created_at: string
}

interface BarisProfil {
  id: string
  nama: string
  email: string | null
  peran: Peran
  avatar?: string | null
}

const keProgress = (r: BarisProgress): CourseProgress => ({
  courseId: r.course_id,
  readSeconds: r.read_seconds,
  bestScore: r.best_score,
  passed: r.passed,
  passedAt: r.passed_at,
  attempts: r.attempts,
  updatedAt: r.updated_at,
})

const keAttempt = (r: BarisAttempt): Attempt => ({
  id: String(r.id),
  courseId: r.course_id,
  score: r.score,
  correct: r.correct,
  total: r.total,
  durationS: r.duration_s,
  createdAt: r.created_at,
})

function terjemah(pesan: string): string {
  const m = pesan.toLowerCase()
  if (m.includes('invalid login credentials')) return 'Email atau kata sandi salah.'
  if (m.includes('email not confirmed')) return 'Email belum dikonfirmasi. Buka kotak masuk email kamu dan klik tautan konfirmasi.'
  if (m.includes('already registered') || m.includes('already been registered')) return 'Email ini sudah terdaftar. Silakan masuk.'
  if (m.includes('password should be at least')) return 'Kata sandi minimal 6 karakter.'
  if (m.includes('unable to validate email') || m.includes('invalid format')) return 'Format email tidak valid.'
  if (m.includes('rate limit') || m.includes('too many')) return 'Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.'
  if (m.includes('papan_peringkat') || m.includes('ubah_profil') || m.includes('could not find the function')) return 'Fitur profil dan peringkat belum disiapkan di server. Minta pembina menjalankan ulang supabase/schema.sql.'
  if (m.includes('failed to fetch') || m.includes('network')) return 'Tidak bisa terhubung ke server. Periksa koneksi internet kamu.'
  return `Terjadi kesalahan: ${pesan}`
}

function cek<T>(hasil: { data: T; error: { message: string } | null }): T {
  if (hasil.error) throw new BackendError(terjemah(hasil.error.message))
  return hasil.data
}

export function buatBackendOnline(url: string, anonKey: string): Backend {
  const sb: SupabaseClient = createClient(url, anonKey, {
    auth: { persistSession: true, autoRefreshToken: true, storageKey: 'myosn-auth' },
  })

  async function profilDari(userId: string, emailCadangan: string, namaCadangan: string): Promise<Profil> {
    let { data, error } = await sb.from('profiles').select('id,nama,email,peran,avatar').eq('id', userId).maybeSingle<BarisProfil>()
    // Kolom avatar belum ada kalau schema.sql versi baru belum dijalankan.
    if (error) ({ data } = await sb.from('profiles').select('id,nama,email,peran').eq('id', userId).maybeSingle<BarisProfil>())
    return {
      id: userId,
      nama: data?.nama || namaCadangan || emailCadangan.split('@')[0],
      email: data?.email || emailCadangan,
      peran: data?.peran === 'pembina' ? 'pembina' : 'siswa',
      avatar: data?.avatar ?? null,
    }
  }

  return {
    mode: 'online',

    async getSession() {
      const { data } = await sb.auth.getSession()
      const u = data.session?.user
      if (!u) return null
      return profilDari(u.id, u.email ?? '', (u.user_metadata?.nama as string) ?? '')
    },

    async signUp(nama, email, password) {
      const res = await sb.auth.signUp({
        email: email.trim(),
        password,
        options: { data: { nama: nama.trim() }, emailRedirectTo: window.location.origin + window.location.pathname },
      })
      const data = cek(res)
      if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
        throw new BackendError('Email ini sudah terdaftar. Silakan masuk.')
      }
      if (!data.session || !data.user) return { profil: null, perluKonfirmasi: true }
      return { profil: await profilDari(data.user.id, data.user.email ?? email, nama), perluKonfirmasi: false }
    },

    async signIn(email, password) {
      const res = await sb.auth.signInWithPassword({ email: email.trim(), password })
      if (res.error) throw new BackendError(terjemah(res.error.message))
      const u = res.data.user
      if (!u) throw new BackendError('Gagal masuk. Coba lagi.')
      return profilDari(u.id, u.email ?? email, (u.user_metadata?.nama as string) ?? '')
    },

    async signOut() {
      await sb.auth.signOut()
    },

    async loadData(userId) {
      const [p, a] = await Promise.all([
        sb.from('course_progress').select('*').eq('user_id', userId),
        sb.from('quiz_attempts').select('*').eq('user_id', userId).order('created_at', { ascending: true }).limit(1000),
      ])
      const progress: Record<string, CourseProgress> = {}
      for (const r of (cek(p) as BarisProgress[]) ?? []) progress[r.course_id] = keProgress(r)
      return { progress, attempts: ((cek(a) as BarisAttempt[]) ?? []).map(keAttempt) }
    },

    async saveProgress(userId, p) {
      cek(
        await sb.from('course_progress').upsert(
          {
            user_id: userId,
            course_id: p.courseId,
            read_seconds: Math.round(p.readSeconds),
            best_score: p.bestScore,
            passed: p.passed,
            passed_at: p.passedAt,
            attempts: p.attempts,
            updated_at: p.updatedAt,
          },
          { onConflict: 'user_id,course_id' },
        ),
      )
    },

    async addAttempt(userId, a) {
      const row = cek(
        await sb
          .from('quiz_attempts')
          .insert({ user_id: userId, course_id: a.courseId, score: a.score, correct: a.correct, total: a.total, duration_s: a.durationS })
          .select('*')
          .single<BarisAttempt>(),
      )
      if (!row) throw new BackendError('Hasil sesi soal gagal disimpan. Coba kumpulkan lagi.')
      return keAttempt(row)
    },

    async listRekap(): Promise<RekapSiswa[]> {
      const [pr, cp] = await Promise.all([
        sb.from('profiles').select('id,nama,email,peran').order('nama'),
        sb.from('course_progress').select('*'),
      ])
      const profil = (cek(pr) as BarisProfil[]) ?? []
      const prog = (cek(cp) as BarisProgress[]) ?? []
      return profil
        .filter((p) => p.peran !== 'pembina')
        .map((p) => {
          const milik = prog.filter((r) => r.user_id === p.id).map(keProgress)
          const last = milik.reduce<string | null>((m, r) => (!m || r.updatedAt > m ? r.updatedAt : m), null)
          return { profil: { id: p.id, nama: p.nama, email: p.email ?? '', peran: p.peran, avatar: p.avatar ?? null }, progress: milik, lastActive: last }
        })
    },

    async ubahProfil(userId, data) {
      cek(await sb.rpc('ubah_profil', { p_nama: data.nama.trim(), p_avatar: data.avatar }))
      const { data: u } = await sb.auth.getUser()
      return profilDari(userId, u.user?.email ?? '', data.nama)
    },

    async listPeringkat(): Promise<BarisPeringkat[]> {
      const rows = (cek(await sb.rpc('papan_peringkat')) as { id: string; nama: string; avatar: string | null; detik: number | string; lulus: number }[]) ?? []
      return rows.map((r) => ({ id: r.id, nama: r.nama || 'Siswa', avatar: r.avatar, detik: Number(r.detik) || 0, lulus: r.lulus || 0 }))
    },
  }
}
