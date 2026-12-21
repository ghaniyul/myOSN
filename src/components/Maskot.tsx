import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import maskot from '../assets/maskot.webp'

type Gaya = 'diam' | 'sapa' | 'lompat' | 'sedih'

/** Maskot myOSN. `gaya` memicu animasi sekali saat muncul atau saat nilainya berubah. */
export default function Maskot({ size = 160, gaya = 'diam', className = '', alt = 'Maskot myOSN' }: { size?: number; gaya?: Gaya; className?: string; alt?: string }) {
  const ref = useRef<HTMLImageElement>(null)
  useGSAP(
    () => {
      const el = ref.current
      if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      if (gaya === 'sapa') {
        gsap.fromTo(el, { y: 24, rotate: -8, opacity: 0 }, { y: 0, rotate: 0, opacity: 1, duration: 0.9, ease: 'back.out(2)' })
      } else if (gaya === 'lompat') {
        gsap.timeline()
          .fromTo(el, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(2.4)' })
          .to(el, { y: -26, duration: 0.28, ease: 'power2.out', yoyo: true, repeat: 3 })
      } else if (gaya === 'sedih') {
        gsap.fromTo(el, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5 })
        gsap.to(el, { rotate: -6, duration: 0.18, yoyo: true, repeat: 3, ease: 'sine.inOut', delay: 0.5 })
      }
    },
    { dependencies: [gaya], scope: ref },
  )
  return (
    <img
      ref={ref}
      src={maskot}
      alt={alt}
      width={size}
      height={size}
      className={`pointer-events-none select-none ${gaya === 'sedih' ? 'grayscale-[35%]' : ''} ${className}`}
      style={{ width: size, height: size, objectFit: 'contain' }}
      draggable={false}
    />
  )
}
