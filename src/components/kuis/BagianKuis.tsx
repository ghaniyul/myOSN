/** Potongan tampilan yang dipakai bersama oleh sesi soal per petak dan mode simulasi. */
import { useEffect, type Ref } from 'react'
import Ikon from '../Ikon'
import { gambarUrl, type Level, type SoalSesi } from '../../lib/soal'

export const HURUF = ['A', 'B', 'C', 'D', 'E']
export const WARNA_LEVEL: Record<Level, string> = { OSK: '#2f7ff0', OSP: '#8e5cf6', OSN: '#f0433b' }
export const NAMA_LEVEL: Record<Level, string> = { OSK: 'Setara OSK (kabupaten)', OSP: 'Setara OSP (provinsi)', OSN: 'Setara OSN (nasional)' }
export const fmt = (d: number) => {
  const t = Math.max(0, Math.floor(d))
  const j = Math.floor(t / 3600)
  const m = Math.floor((t % 3600) / 60)
  const s = String(t % 60).padStart(2, '0')
  return j ? `${j}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`
}

const TIPE_LABEL: Record<SoalSesi['tipe'], string | null> = { pg: null, kompleks: 'Pilihan ganda kompleks', sebab: 'Sebab akibat' }

/** Badan soal sesuai tipenya: teks biasa, daftar pernyataan bernomor, atau pernyataan SEBAB alasan. */
export function IsiSoal({ s, besar = false }: { s: SoalSesi; besar?: boolean }) {
  const ukuran = besar ? 'text-[1.05rem]' : ''
  const label = TIPE_LABEL[s.tipe]
  return (
    <div className={besar ? 'mt-3' : ''}>
      {label && (
        <span className="mb-2 inline-block rounded-md bg-[#efe7ff] px-2 py-0.5 text-xs font-bold text-[#5b3fb8]">{label}</span>
      )}
      {s.tipe === 'sebab' ? (
        <div className={`grid gap-2 leading-relaxed ${ukuran}`}>
          <p className="rounded-xl bg-[#e2eeff] px-3 py-2.5">
            <span className="block text-xs font-bold uppercase tracking-wide text-[#1b5fc4]">Pernyataan</span>
            <span className="whitespace-pre-line">{s.teks}</span>
          </p>
          <p className="text-center font-display text-sm font-extrabold tracking-[0.2em] text-ink-soft">SEBAB</p>
          <p className="rounded-xl bg-[#fff1e6] px-3 py-2.5">
            <span className="block text-xs font-bold uppercase tracking-wide text-[#b34d00]">Alasan</span>
            <span className="whitespace-pre-line">{s.alasan}</span>
          </p>
        </div>
      ) : (
        <>
          <p className={`whitespace-pre-line leading-relaxed ${ukuran}`}>{s.teks}</p>
          {s.tipe === 'kompleks' && s.pernyataan && (
            <ol className={`mt-3 grid gap-1.5 leading-relaxed ${ukuran}`}>
              {s.pernyataan.map((p, i) => (
                <li key={i} className="flex gap-2.5 rounded-lg bg-paper px-3 py-2">
                  <span className="shrink-0 font-display font-bold text-ungu">({i + 1})</span>
                  <span className="whitespace-pre-line">{p}</span>
                </li>
              ))}
            </ol>
          )}
        </>
      )}
    </div>
  )
}

/** Kotak nomor soal. Nomor aktif jingga, yang sudah dijawab tosca. */
export function GridNomor({
  sesi, jawaban, ke, aktif, onPilih,
}: {
  sesi: SoalSesi[]
  jawaban: (number | null)[]
  ke: number
  aktif: boolean
  onPilih: (i: number) => void
}) {
  const terjawab = jawaban.filter((j) => j !== null).length
  return (
    <nav aria-label="Nomor soal" className="mt-5">
      <ol className="grid grid-cols-10 gap-1 sm:gap-1.5">
        {sesi.map((q, i) => (
          <li key={q.id}>
            <button
              type="button"
              onClick={() => onPilih(i)}
              aria-label={`Soal ${i + 1}, ${q.level}${jawaban[i] !== null ? ', sudah dijawab' : ''}`}
              aria-current={aktif && i === ke ? 'step' : undefined}
              className={`grid h-9 w-full place-items-center rounded-lg border-2 border-garis font-display text-[13px] font-bold transition-colors sm:h-10 sm:text-sm ${
                aktif && i === ke ? 'border-jingga bg-jingga text-white' : jawaban[i] !== null ? 'border-tosca bg-tosca text-white' : 'bg-white'
              }`}
            >
              {i + 1}
            </button>
          </li>
        ))}
      </ol>
      <p className="mt-2 text-sm font-semibold text-ink-soft">{terjawab} dari {sesi.length} soal dijawab</p>
    </nav>
  )
}

/** Kartu satu soal: badan soal, gambar, pilihan, dan tombol pindah soal. */
export function KartuSoal({
  s, nomor, total, dipilih, onPilih, onPindah, onPeriksa, kartuRef,
}: {
  s: SoalSesi
  nomor: number
  total: number
  dipilih: number | null
  onPilih: (i: number) => void
  onPindah: (ke: number) => void
  onPeriksa: () => void
  kartuRef?: Ref<HTMLDivElement>
}) {
  const i0 = nomor - 1
  return (
    <div ref={kartuRef} className="papan mt-5 p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-display text-lg font-bold">Soal {nomor}</span>
        <span className="rounded-md border-2 border-garis px-2 py-0.5 text-xs font-bold text-white" style={{ background: WARNA_LEVEL[s.level] }} title={NAMA_LEVEL[s.level]}>
          {NAMA_LEVEL[s.level]}
        </span>
      </div>
      <IsiSoal s={s} besar />
      {s.gambar && (
        <figure className="mt-4">
          <img src={gambarUrl(s.gambar.file)} alt={s.gambar.alt} className="mx-auto max-h-[340px] w-auto max-w-full rounded-lg border-2 border-garis/15 bg-white object-contain" loading="eager" />
        </figure>
      )}
      <div role="radiogroup" aria-label={`Pilihan jawaban soal ${nomor}`} className="mt-5 grid gap-2.5">
        {s.opsi.map((o, i) => {
          const aktif = dipilih === i
          return (
            <button
              key={i}
              type="button"
              role="radio"
              aria-checked={aktif}
              aria-label={`${HURUF[i]}. ${o}`}
              onClick={() => onPilih(i)}
              className={`flex min-h-[52px] items-start gap-3 rounded-xl border-2 border-garis px-3 py-2.5 text-left transition-[transform,background-color] duration-100 active:translate-x-[2px] active:translate-y-[2px] ${
                aktif ? 'border-tosca bg-[#e3f7f4] shadow-[0_3px_0_0_#0a8579]' : 'bg-white shadow-[var(--shadow-papan-kecil)] hover:border-[#bfe9e3] hover:bg-[#f3fbfa]'
              }`}
            >
              <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg border-2 font-display font-bold ${aktif ? 'border-tosca bg-tosca text-white' : 'border-garis bg-paper text-ink-2'}`}>{HURUF[i]}</span>
              <span className="whitespace-pre-line pt-1 leading-snug">{o}</span>
            </button>
          )
        })}
      </div>
      <div className="mt-6 flex items-center justify-between gap-3">
        <button type="button" className="tombol" onClick={() => onPindah(i0 - 1)} disabled={i0 === 0}>
          <Ikon nama="kiri" size={18} /> Sebelumnya
        </button>
        {i0 < total - 1 ? (
          <button type="button" className="tombol tombol-biru" onClick={() => onPindah(i0 + 1)}>
            Berikutnya <Ikon nama="kanan" size={18} />
          </button>
        ) : (
          <button type="button" className="tombol tombol-utama" onClick={onPeriksa}>
            Periksa jawaban
          </button>
        )}
      </div>
      <p className="mt-4 hidden text-xs text-ink-soft md:block">Pintasan papan ketik: tekan angka atau huruf pilihan (1 sampai 5, A sampai E) untuk memilih, panah kiri dan kanan untuk pindah soal.</p>
    </div>
  )
}

/** Pintasan papan ketik untuk memilih jawaban dan pindah soal. */
export function usePintasanKuis(aktif: boolean, jumlahOpsi: number, ke: number, total: number, pilih: (i: number) => void, pindah: (i: number) => void) {
  useEffect(() => {
    if (!aktif) return
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null
      if (t?.closest?.('input, textarea, [contenteditable]') || e.ctrlKey || e.metaKey || e.altKey) return
      const k = e.key.toLowerCase()
      const idx = /^[1-5]$/.test(k) ? Number(k) - 1 : ['a', 'b', 'c', 'd', 'e'].indexOf(k)
      if (idx >= 0 && idx < jumlahOpsi) {
        e.preventDefault()
        pilih(idx)
      } else if (e.key === 'ArrowRight' && ke < total - 1) pindah(ke + 1)
      else if (e.key === 'ArrowLeft' && ke > 0) pindah(ke - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [aktif, jumlahOpsi, ke, total, pilih, pindah])
}

/** Daftar pembahasan setelah sesi dikumpulkan. */
export function DaftarPembahasan({ sesi, jawaban, label }: { sesi: SoalSesi[]; jawaban: (number | null)[]; label?: (s: SoalSesi) => string | null }) {
  return (
    <section className="mt-8">
      <h2 className="font-display text-2xl font-bold">Pembahasan</h2>
      <ol className="mt-3 grid gap-3">
        {sesi.map((s, i) => {
          const j = jawaban[i]
          const benarKah = j === s.kunci
          const ket = label?.(s)
          return (
            <li key={s.id} className="papan-datar p-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`grid h-7 w-7 place-items-center rounded-lg border-2 border-garis text-white ${benarKah ? 'bg-biologi' : 'bg-merah'}`}>
                  <Ikon nama={benarKah ? 'centang' : 'silang'} size={16} strokeWidth={3} />
                </span>
                <span className="font-display font-bold">Soal {i + 1}</span>
                <span className="text-xs font-bold" style={{ color: WARNA_LEVEL[s.level] }}>{s.level}</span>
                {ket && <span className="text-xs font-semibold text-ink-soft">· {ket}</span>}
              </div>
              <div className="mt-2"><IsiSoal s={s} /></div>
              {s.gambar && <img src={gambarUrl(s.gambar.file)} alt={s.gambar.alt} className="mt-3 max-h-[260px] w-auto max-w-full rounded-lg object-contain" loading="lazy" />}
              <ul className="mt-3 grid gap-1.5 text-[15px]">
                {s.opsi.map((o, k) => (
                  <li
                    key={k}
                    className={`flex gap-2 rounded-lg px-2.5 py-1.5 ${k === s.kunci ? 'bg-biologi/15 font-semibold' : k === j ? 'bg-merah/10 line-through decoration-merah/60' : ''}`}
                  >
                    <span className="font-display font-bold">{HURUF[k]}.</span>
                    <span className="whitespace-pre-line">{o}</span>
                    {k === s.kunci && <span className="ml-auto shrink-0 text-xs font-bold text-[#0f5235]">Kunci</span>}
                    {k === j && k !== s.kunci && <span className="ml-auto shrink-0 text-xs font-bold text-merah-tua">Jawabanmu</span>}
                  </li>
                ))}
              </ul>
              {j === null && <p className="mt-2 text-sm font-semibold text-merah-tua">Tidak dijawab.</p>}
              <p className="mt-3 rounded-lg bg-paper px-3 py-2 text-[15px] leading-relaxed"><b>Pembahasan:</b> {s.pembahasan}</p>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
