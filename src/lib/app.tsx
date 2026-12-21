import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { backend, BackendError, type CourseProgress, type DataBelajar, type Profil } from './backend'
import { COURSES, getCourse } from './kurikulum'
import { lencanaDidapat } from './lencana'
import { kosong } from './progres'
import { NILAI_LULUS } from './aturan'
import { Ctx, pesanGalat, type AppState } from './appKonteks'

const KOSONG: DataBelajar = { progress: {}, attempts: [] }

export function AppProvider({ children }: { children: ReactNode }) {
  const [siap, setSiap] = useState(false)
  const [profil, setProfil] = useState<Profil | null>(null)
  const [data, setData] = useState<DataBelajar>(KOSONG)
  const [galat, setGalat] = useState<string | null>(null)
  const dataRef = useRef(data)
  dataRef.current = data
  const profilRef = useRef(profil)
  profilRef.current = profil
  const bacaTertunda = useRef<Record<string, number>>({})

  const muatData = useCallback(async (p: Profil) => {
    const d = await backend.loadData(p.id)
    setData(d)
  }, [])

  useEffect(() => {
    let batal = false
    ;(async () => {
      try {
        const p = await backend.getSession()
        if (batal) return
        if (p) {
          setProfil(p)
          await muatData(p)
        }
      } catch (e) {
        if (!batal) setGalat(pesanGalat(e))
      } finally {
        if (!batal) setSiap(true)
      }
    })()
    return () => {
      batal = true
    }
  }, [muatData])

  const masuk = useCallback(async (email: string, sandi: string) => {
    const p = await backend.signIn(email, sandi)
    await muatData(p)
    setProfil(p)
  }, [muatData])

  const daftar = useCallback(async (nama: string, email: string, sandi: string) => {
    const h = await backend.signUp(nama, email, sandi)
    if (h.profil) {
      await muatData(h.profil)
      setProfil(h.profil)
    }
    return { perluKonfirmasi: h.perluKonfirmasi }
  }, [muatData])

  const simpanWaktuBaca = useCallback(async () => {
    const p = profilRef.current
    const tertunda = bacaTertunda.current
    bacaTertunda.current = {}
    if (!p) return
    const simpan = Object.keys(tertunda).map((id) => {
      const cp = dataRef.current.progress[id]
      return cp ? backend.saveProgress(p.id, cp) : Promise.resolve()
    })
    try {
      await Promise.all(simpan)
    } catch (e) {
      setGalat(pesanGalat(e))
    }
  }, [])

  const keluar = useCallback(async () => {
    await simpanWaktuBaca()
    await backend.signOut()
    setProfil(null)
    setData(KOSONG)
  }, [simpanWaktuBaca])

  const tambahWaktuBaca = useCallback((courseId: string, detik: number) => {
    if (!profilRef.current || detik <= 0) return
    setData((d) => {
      const lama = d.progress[courseId] ?? kosong(courseId)
      const baru: CourseProgress = { ...lama, readSeconds: lama.readSeconds + detik, updatedAt: new Date().toISOString() }
      const next = { ...d, progress: { ...d.progress, [courseId]: baru } }
      dataRef.current = next
      return next
    })
    bacaTertunda.current[courseId] = (bacaTertunda.current[courseId] ?? 0) + detik
  }, [])

  const kirimHasil = useCallback<AppState['kirimHasil']>(async (courseId, h) => {
    const p = profilRef.current
    if (!p) throw new BackendError('Sesi login berakhir. Silakan masuk lagi.')
    const sebelum = dataRef.current
    const lama = sebelum.progress[courseId] ?? kosong(courseId)
    const lulus = h.nilai >= NILAI_LULUS
    const sekarang = new Date().toISOString()
    const baru: CourseProgress = {
      ...lama,
      bestScore: lama.bestScore == null ? h.nilai : Math.max(lama.bestScore, h.nilai),
      passed: lama.passed || lulus,
      passedAt: lama.passedAt ?? (lulus ? sekarang : null),
      attempts: lama.attempts + 1,
      updatedAt: sekarang,
    }
    const attempt = await backend.addAttempt(p.id, { courseId, score: h.nilai, correct: h.benar, total: h.total, durationS: h.durasiS })
    await backend.saveProgress(p.id, baru)
    delete bacaTertunda.current[courseId]
    const next: DataBelajar = { progress: { ...sebelum.progress, [courseId]: baru }, attempts: [...sebelum.attempts, attempt] }
    dataRef.current = next
    setData(next)
    const lamaLencana = new Set(lencanaDidapat(sebelum.progress, sebelum.attempts).map((l) => l.id))
    const c = getCourse(courseId)
    return {
      attempt,
      lulus,
      lulusPertamaKali: lulus && !lama.passed,
      rekorBaru: lama.bestScore == null || h.nilai > lama.bestScore,
      berikutnya: c && c.index < COURSES.length - 1 ? COURSES[c.index + 1] : null,
      lencanaBaru: lencanaDidapat(next.progress, next.attempts).filter((l) => !lamaLencana.has(l.id)),
    }
  }, [])

  useEffect(() => {
    const id = window.setInterval(() => void simpanWaktuBaca(), 20000)
    const sembunyi = () => document.visibilityState === 'hidden' && void simpanWaktuBaca()
    document.addEventListener('visibilitychange', sembunyi)
    window.addEventListener('pagehide', sembunyi)
    return () => {
      window.clearInterval(id)
      document.removeEventListener('visibilitychange', sembunyi)
      window.removeEventListener('pagehide', sembunyi)
    }
  }, [simpanWaktuBaca])

  const ubahProfil = useCallback<AppState['ubahProfil']>(async (nama, avatar) => {
    const p = profilRef.current
    if (!p) throw new BackendError('Kamu belum masuk.')
    const baru = await backend.ubahProfil(p.id, { nama, avatar })
    setProfil({ ...baru, peran: p.peran })
  }, [])

  const nilai = useMemo<AppState>(
    () => ({ mode: backend.mode, siap, profil, data, galat, masuk, daftar, keluar, tambahWaktuBaca, simpanWaktuBaca, kirimHasil, ubahProfil }),
    [siap, profil, data, galat, masuk, daftar, keluar, tambahWaktuBaca, simpanWaktuBaca, kirimHasil, ubahProfil],
  )
  return <Ctx.Provider value={nilai}>{children}</Ctx.Provider>
}
