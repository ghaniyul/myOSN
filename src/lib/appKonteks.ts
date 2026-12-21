import { createContext, useContext } from 'react'
import { BackendError, type Attempt, type DataBelajar, type Profil } from './backend'
import type { Course } from './kurikulum'
import type { Lencana } from './lencana'

export interface HasilKirim {
  attempt: Attempt
  lulus: boolean
  lulusPertamaKali: boolean
  rekorBaru: boolean
  berikutnya: Course | null
  lencanaBaru: Lencana[]
}

export interface AppState {
  mode: 'lokal' | 'online'
  siap: boolean
  profil: Profil | null
  data: DataBelajar
  galat: string | null
  masuk: (email: string, sandi: string) => Promise<void>
  daftar: (nama: string, email: string, sandi: string) => Promise<{ perluKonfirmasi: boolean }>
  keluar: () => Promise<void>
  tambahWaktuBaca: (courseId: string, detik: number) => void
  simpanWaktuBaca: () => Promise<void>
  kirimHasil: (courseId: string, h: { nilai: number; benar: number; total: number; durasiS: number }) => Promise<HasilKirim>
  ubahProfil: (nama: string, avatar: string | null) => Promise<void>
}

export const Ctx = createContext<AppState | null>(null)

export const pesanGalat = (e: unknown) =>
  e instanceof BackendError ? e.message : e instanceof Error ? `Terjadi kesalahan: ${e.message}` : 'Terjadi kesalahan yang tidak diketahui.'

export function useApp() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useApp dipakai di luar AppProvider')
  return v
}
