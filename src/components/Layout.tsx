import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useApp } from '../lib/appKonteks'
import { useLenis } from '../hooks/useLenis'
import Avatar from './Avatar'
import Ikon, { type NamaIkon } from './Ikon'
import maskot from '../assets/maskot.webp'

interface Tujuan {
  to: string
  label: string
  ikon: NamaIkon
  warna: string
  muda: string
}

export default function Layout() {
  useLenis()
  const { profil, keluar, mode } = useApp()
  const nav = useNavigate()
  const [sedangKeluar, setSedangKeluar] = useState(false)
  const tujuan: Tujuan[] = [
    { to: '/', label: 'Peta', ikon: 'peta', warna: '#ff7a1a', muda: '#fff1e6' },
    { to: '/simulasi', label: 'Simulasi', ikon: 'jam', warna: '#e8457f', muda: '#ffe8f1' },
    { to: '/peringkat', label: 'Peringkat', ikon: 'piala', warna: '#c98a00', muda: '#fff6d6' },
    { to: '/dashboard', label: 'Pencapaian', ikon: 'grafik', warna: '#12b3a3', muda: '#e3f7f4' },
    ...(profil?.peran === 'pembina' ? [{ to: '/rekap', label: 'Rekap', ikon: 'tim' as NamaIkon, warna: '#8e5cf6', muda: '#f1ebff' }] : []),
  ]

  async function onKeluar() {
    setSedangKeluar(true)
    try {
      await keluar()
      nav('/masuk', { replace: true })
    } finally {
      setSedangKeluar(false)
    }
  }

  return (
    <div className="min-h-dvh pb-[calc(76px+env(safe-area-inset-bottom))] md:pb-0">
      <a href="#isi" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 tombol">Lewati ke isi</a>
      <header className="sticky top-0 z-30 border-b-2 border-garis bg-white/95 backdrop-blur-[3px]">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6">
          <NavLink to="/" className="flex items-center gap-2 rounded-lg" aria-label="myOSN, ke peta belajar">
            <img src={maskot} alt="" width={40} height={40} className="h-10 w-10 object-contain" />
            <span className="font-display text-[26px] font-extrabold leading-none tracking-tight">
              <span className="text-tosca">my</span>
              <span className="text-merah">O</span>
              <span className="text-biru">S</span>
              <span className="text-jingga">N</span>
            </span>
          </NavLink>
          <nav aria-label="Navigasi utama" className="ml-6 hidden items-center gap-1.5 md:flex">
            {tujuan.map((t) => (
              <NavLink
                key={t.to}
                to={t.to}
                end={t.to === '/'}
                style={({ isActive }) => (isActive ? { background: t.muda, color: t.warna } : undefined)}
                className={({ isActive }) =>
                  `group flex min-h-11 items-center gap-2 rounded-2xl px-2 pr-3.5 font-display font-bold transition-colors ${isActive ? '' : 'text-ink-2 hover:bg-paper'}`
                }
              >
                {({ isActive }) => (
                  <>
                    <span
                      className="grid h-8 w-8 place-items-center rounded-xl transition-colors"
                      style={{ background: isActive ? t.warna : t.muda, color: isActive ? '#fff' : t.warna }}
                    >
                      <Ikon nama={t.ikon} size={18} />
                    </span>
                    {t.label}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <span
              className={`hidden items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold sm:flex ${mode === 'online' ? 'bg-[#e3f7f4] text-tosca-tua' : 'bg-paper text-ink-soft'}`}
              title={mode === 'online' ? 'Progres tersimpan di server dan ikut ke perangkat lain' : 'Progres tersimpan di browser perangkat ini saja'}
            >
              <Ikon nama={mode === 'online' ? 'awan' : 'perangkat'} size={15} />
              {mode === 'online' ? 'Online' : 'Perangkat ini'}
            </span>
            {profil && (
              <NavLink
                to="/profil"
                className={({ isActive }) => `flex min-h-11 items-center gap-2 rounded-2xl pl-1 pr-1 transition-colors hover:bg-paper lg:pr-3 ${isActive ? 'bg-paper' : ''}`}
                aria-label={`Profil ${profil.nama}`}
                title="Ubah profil"
              >
                <Avatar avatar={profil.avatar} uid={profil.id} size={38} />
                <span className="hidden max-w-36 truncate text-sm font-bold lg:block">{profil.nama}</span>
              </NavLink>
            )}
            <button type="button" onClick={onKeluar} disabled={sedangKeluar} className="tombol min-h-11 px-3 text-sm" aria-label="Keluar dari akun">
              <Ikon nama="keluar" size={18} />
              <span className="hidden sm:inline">Keluar</span>
            </button>
          </div>
        </div>
      </header>

      <main id="isi" className="outline-none" tabIndex={-1}>
        <Outlet />
      </main>

      <nav
        aria-label="Navigasi utama"
        className="fixed inset-x-0 bottom-0 z-30 border-t-2 border-garis bg-white pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        <ul className="mx-auto flex max-w-md">
          {tujuan.map((t) => (
            <li key={t.to} className="flex-1">
              <NavLink
                to={t.to}
                end={t.to === '/'}
                style={({ isActive }) => ({ color: isActive ? t.warna : undefined })}
                className="flex h-[66px] flex-col items-center justify-center gap-0.5 font-display text-[13px] font-bold text-ink-soft"
              >
                {({ isActive }) => (
                  <>
                    <span className="grid h-8 w-12 place-items-center rounded-full transition-colors" style={{ background: isActive ? t.warna : 'transparent', color: isActive ? '#fff' : t.warna }}>
                      <Ikon nama={t.ikon} size={21} />
                    </span>
                    {t.label}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
