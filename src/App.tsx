import { createHashRouter, Navigate, Outlet, RouterProvider, useLocation } from 'react-router-dom'
import LabStiker from './pages/LabStiker'
import Simulasi from './pages/Simulasi'
import Peringkat from './pages/Peringkat'
import Profil from './pages/Profil'
import { AppProvider } from './lib/app'
import { useApp } from './lib/appKonteks'
import Layout from './components/Layout'
import Masuk from './pages/Masuk'
import Peta from './pages/Peta'
import Course from './pages/Course'
import Kuis from './pages/Kuis'
import Dashboard from './pages/Dashboard'
import Rekap from './pages/Rekap'
import TidakAda from './pages/TidakAda'
import Maskot from './components/Maskot'

function Memuat() {
  return (
    <div className="grid min-h-dvh place-items-center" role="status">
      <div className="grid justify-items-center gap-3">
        <Maskot size={110} gaya="sapa" alt="" />
        <p className="font-display text-lg font-semibold text-ink-soft">Membuka myOSN...</p>
      </div>
    </div>
  )
}

function WajibMasuk() {
  const { siap, profil } = useApp()
  const lokasi = useLocation()
  if (!siap) return <Memuat />
  if (!profil) return <Navigate to="/masuk" replace state={{ dari: lokasi.pathname }} />
  return <Outlet />
}

function HalamanMasuk() {
  const { siap } = useApp()
  return siap ? <Masuk /> : <Memuat />
}

const router = createHashRouter([
  { path: '/masuk', element: <HalamanMasuk /> },
  ...(import.meta.env.DEV ? [{ path: '/lab-stiker', element: <LabStiker /> }] : []),
  {
    element: <WajibMasuk />,
    children: [
      {
        element: <Layout />,
        children: [
          { index: true, element: <Peta /> },
          { path: 'course/:id', element: <Course /> },
          { path: 'kuis/:id', element: <Kuis /> },
          { path: 'simulasi', element: <Simulasi /> },
          { path: 'peringkat', element: <Peringkat /> },
          { path: 'profil', element: <Profil /> },
          { path: 'dashboard', element: <Dashboard /> },
          { path: 'rekap', element: <Rekap /> },
          { path: '*', element: <TidakAda /> },
        ],
      },
    ],
  },
])

export default function App() {
  return (
    <AppProvider>
      <RouterProvider router={router} />
    </AppProvider>
  )
}
