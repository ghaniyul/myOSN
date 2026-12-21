import { useId, type ReactNode } from 'react'

/**
 * Bingkai stiker: tepi potong putih dan bayangan lembut dibuat otomatis
 * dari bentuk gambarnya, jadi setiap gambar cukup berisi seninya saja.
 * Gambar memakai viewBox 0 0 120 120 dan sebaiknya berada di antara 12 sampai 108.
 */
export default function Stiker({
  children,
  size = 64,
  tepi = 5,
  className,
  pudar = false,
}: {
  children: ReactNode
  size?: number
  tepi?: number
  className?: string
  pudar?: boolean
}) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} className={className} aria-hidden="true" overflow="visible">
      <defs>
        <filter id={`s${id}`} filterUnits="userSpaceOnUse" x={-12} y={-12} width={144} height={144} colorInterpolationFilters="sRGB">
          <feMorphology in="SourceAlpha" operator="dilate" radius={tepi} result="tebal" />
          <feFlood floodColor="#ffffff" />
          <feComposite in2="tebal" operator="in" result="putih" />
          <feDropShadow in="putih" dx="0" dy="3.5" stdDeviation="2.6" floodColor="#5b4325" floodOpacity="0.38" result="bayang" />
          <feMerge>
            <feMergeNode in="bayang" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        {pudar && (
          <filter id={`p${id}`} filterUnits="userSpaceOnUse" x={-12} y={-12} width={144} height={144} colorInterpolationFilters="sRGB">
            <feColorMatrix type="saturate" values="0.2" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.68" />
            </feComponentTransfer>
          </filter>
        )}
      </defs>
      <g filter={`url(#s${id})`}>
        <g filter={pudar ? `url(#p${id})` : undefined}>{children}</g>
      </g>
    </svg>
  )
}
