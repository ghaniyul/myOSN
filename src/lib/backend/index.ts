import { buatBackendLokal } from './lokal'
import { buatBackendOnline } from './online'
import type { Backend } from './types'

const url = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim()
const key = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim()

export const backend: Backend = url && key ? buatBackendOnline(url, key) : buatBackendLokal()
export * from './types'
