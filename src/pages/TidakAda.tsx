import { Link } from 'react-router-dom'
import Maskot from '../components/Maskot'

export default function TidakAda() {
  return (
    <div className="mx-auto grid max-w-lg justify-items-center gap-4 px-4 py-16 text-center">
      <Maskot size={130} gaya="sedih" />
      <h1 className="font-display text-3xl font-bold">Halaman tidak ditemukan</h1>
      <p className="text-ink-2">Alamat ini tidak ada di myOSN. Mungkin tautannya salah ketik.</p>
      <Link to="/" className="tombol tombol-utama">Kembali ke peta</Link>
    </div>
  )
}
