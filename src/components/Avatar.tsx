import { infoAvatar } from '../lib/avatar'

/** Avatar pengguna: karakter bawaan atau foto unggahan, dalam bingkai bulat-kotak. */
export default function Avatar({ avatar, uid, size = 44, className = '', judul }: { avatar: string | null | undefined; uid: string; size?: number; className?: string; judul?: string }) {
  const a = infoAvatar(avatar, uid)
  return (
    <span
      className={`inline-grid shrink-0 place-items-center overflow-hidden rounded-[30%] border-2 border-garis ${className}`}
      style={{ width: size, height: size, background: a.latar }}
      title={judul}
    >
      <img
        src={a.src}
        alt=""
        width={size}
        height={size}
        loading="lazy"
        draggable={false}
        className={a.foto ? 'h-full w-full object-cover' : 'h-[92%] w-[92%] object-contain'}
      />
    </span>
  )
}
