import { HIASAN, SENI_BAB, Stiker } from '../components/stiker'
import { BAB_PENDEK } from '../lib/kurikulum'

/** Halaman uji stiker, hanya untuk mode pengembangan. */
export default function LabStiker() {
  const latar = {
    backgroundColor: '#fbf3e2',
    backgroundImage: 'linear-gradient(#ecdcbb 1px, transparent 1px), linear-gradient(90deg, #ecdcbb 1px, transparent 1px)',
    backgroundSize: '30px 30px',
  }
  return (
    <main className="min-h-dvh p-6" style={latar}>
      <h1 className="font-display text-2xl font-extrabold">Lab stiker</h1>
      <h2 className="mt-4 font-display text-lg font-bold">Bab (besar 160)</h2>
      <ul className="mt-2 flex flex-wrap gap-6">
        {Object.keys(BAB_PENDEK).map(Number).map((b) => (
          <li key={b} className="grid justify-items-center gap-1" data-bab={b}>
            {SENI_BAB[b] ? <Stiker size={160}>{SENI_BAB[b]()}</Stiker> : <span className="grid h-40 w-40 place-items-center rounded-full border-2 border-dashed border-[#c9b07f] text-sm">belum</span>}
            <span className="font-tangan text-sm font-bold">{b}. {BAB_PENDEK[b]}</span>
          </li>
        ))}
      </ul>
      <h2 className="mt-6 font-display text-lg font-bold">Bab (kecil 56) dan pudar</h2>
      <ul className="mt-2 flex flex-wrap gap-3">
        {Object.keys(SENI_BAB).map(Number).map((b) => (
          <li key={b} className="flex gap-1">
            <Stiker size={56}>{SENI_BAB[b]()}</Stiker>
            <Stiker size={56} pudar>{SENI_BAB[b]()}</Stiker>
          </li>
        ))}
      </ul>
      <h2 className="mt-6 font-display text-lg font-bold">Hiasan (140)</h2>
      <ul className="mt-2 flex flex-wrap gap-6">
        {Object.entries(HIASAN).map(([k, f]) => (
          <li key={k} className="grid justify-items-center gap-1" data-hiasan={k}>
            <Stiker size={140}>{f()}</Stiker>
            <span className="font-tangan text-sm font-bold">{k}</span>
          </li>
        ))}
      </ul>
    </main>
  )
}
