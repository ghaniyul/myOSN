import k1 from '../assets/avatar/k1.webp'
import k2 from '../assets/avatar/k2.webp'
import k3 from '../assets/avatar/k3.webp'
import k4 from '../assets/avatar/k4.webp'
import k5 from '../assets/avatar/k5.webp'
import k6 from '../assets/avatar/k6.webp'
import k7 from '../assets/avatar/k7.webp'
import k8 from '../assets/avatar/k8.webp'
import k9 from '../assets/avatar/k9.webp'
import k10 from '../assets/avatar/k10.webp'
import { COURSES } from './kurikulum'

/** Sepuluh karakter avatar bawaan: maskot myOSN dengan atribut sains yang berbeda. */
export const AVATAR = [
  { id: 'k1', nama: 'Kimiawan', src: k1, latar: '#e2eeff' },
  { id: 'k2', nama: 'Tunas', src: k2, latar: '#dcf5e8' },
  { id: 'k3', nama: 'Astronot', src: k3, latar: '#efe7ff' },
  { id: 'k4', nama: 'Profesor', src: k4, latar: '#fff6d6' },
  { id: 'k5', nama: 'Biolog', src: k5, latar: '#e3f7f4' },
  { id: 'k6', nama: 'Geolog', src: k6, latar: '#fff1e6' },
  { id: 'k7', nama: 'Mekar', src: k7, latar: '#ffe8f1' },
  { id: 'k8', nama: 'Cuaca', src: k8, latar: '#e6f4ff' },
  { id: 'k9', nama: 'Optika', src: k9, latar: '#f3ecff' },
  { id: 'k10', nama: 'Juara', src: k10, latar: '#fff3c4' },
] as const

const byId = new Map<string, (typeof AVATAR)[number]>(AVATAR.map((a) => [a.id, a]))

/** Karakter bawaan untuk pengguna yang belum memilih, tetap sama untuk id yang sama. */
export function avatarOtomatis(uid: string) {
  let h = 0
  for (const ch of uid) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  return AVATAR[h % AVATAR.length]
}

export function infoAvatar(avatar: string | null | undefined, uid: string): { src: string; latar: string; foto: boolean; nama: string } {
  if (avatar?.startsWith('data:image/')) return { src: avatar, latar: '#f4f1ea', foto: true, nama: 'Foto profil' }
  const k = (avatar && byId.get(avatar)) || avatarOtomatis(uid)
  return { src: k.src, latar: k.latar, foto: false, nama: k.nama }
}

/** Perkecil foto jadi persegi 192 px (JPEG) supaya ringan disimpan dan ditampilkan. */
export async function fotoKeDataUrl(file: File, sisi = 192): Promise<string> {
  if (!file.type.startsWith('image/')) throw new Error('File harus berupa gambar (JPG, PNG, atau WEBP).')
  if (file.size > 10 * 1024 * 1024) throw new Error('Ukuran foto maksimal 10 MB.')
  const url = URL.createObjectURL(file)
  try {
    const img = await new Promise<HTMLImageElement>((ok, gagal) => {
      const i = new Image()
      i.onload = () => ok(i)
      i.onerror = () => gagal(new Error('Foto tidak bisa dibaca. Coba foto lain.'))
      i.src = url
    })
    const s = Math.min(img.naturalWidth, img.naturalHeight)
    const kanvas = document.createElement('canvas')
    kanvas.width = sisi
    kanvas.height = sisi
    const ctx = kanvas.getContext('2d')
    if (!ctx) throw new Error('Browser tidak mendukung pengolahan foto.')
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, sisi, sisi)
    ctx.drawImage(img, (img.naturalWidth - s) / 2, (img.naturalHeight - s) / 2, s, s, 0, 0, sisi, sisi)
    return kanvas.toDataURL('image/jpeg', 0.85)
  } finally {
    URL.revokeObjectURL(url)
  }
}

/** Level = nomor petak yang sedang dikerjakan (petak lulus berurutan dari awal). */
export function levelDari(lulus: number) {
  const total = COURSES.length
  return lulus >= total ? { nomor: total, tamat: true, label: 'Tamat' } : { nomor: lulus + 1, tamat: false, label: `Petak ${lulus + 1}` }
}

export function durasiPanjang(detik: number) {
  const d = Math.max(0, Math.round(detik))
  if (d < 60) return `${d} dtk`
  const j = Math.floor(d / 3600)
  const m = Math.floor((d % 3600) / 60)
  return j ? `${j} j ${m} mnt` : `${m} mnt`
}
