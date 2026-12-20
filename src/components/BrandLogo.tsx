import { useId } from 'react'

interface BrandLogoProps {
  size?: number
  className?: string
}

/**
 * Custom geometric "M." brand monogram for Mohan S.
 * Built from faceted SVG paths (never a plain text glyph) with a cyan→blue→violet
 * gradient tile, crisp white geometric M, and contrasting gold accent dot.
 */
export default function BrandLogo({ size = 36, className = '' }: BrandLogoProps) {
  const uid = useId().replace(/:/g, '')
  const bgId = `m-brand-bg-${uid}`
  const glossId = `m-brand-gloss-${uid}`
  const dotHaloId = `m-brand-dot-${uid}`

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 drop-shadow-[0_4px_12px_rgba(54,124,245,0.22)] ${className}`}
    >
      <defs>
        <linearGradient id={bgId} x1="6" y1="6" x2="94" y2="94" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22C1DC" />
          <stop offset="52%" stopColor="#367CF5" />
          <stop offset="100%" stopColor="#6654E8" />
        </linearGradient>
        <radialGradient id={glossId} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(24 18) rotate(45) scale(68)">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={dotHaloId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F5C542" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#F5C542" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Rounded-square tile (14px equivalent at card scale) */}
      <rect x="2" y="2" width="96" height="96" rx="26" fill={`url(#${bgId})`} />
      <rect x="2" y="2" width="96" height="96" rx="26" fill={`url(#${glossId})`} />
      <rect
        x="3"
        y="3"
        width="94"
        height="94"
        rx="25"
        stroke="#FFFFFF"
        strokeOpacity="0.22"
        strokeWidth="1.5"
      />

      {/* Custom faceted geometric M */}
      <path
        d="M21 73V29C21 26.8 22.8 25 25 25H31.8C33.5 25 35.1 25.9 36 27.4L47.5 46.8L59 27.4C59.9 25.9 61.5 25 63.2 25H70C72.2 25 74 26.8 74 29V73H62.5V46.5L50.8 65.5C49.3 67.9 45.7 67.9 44.2 65.5L32.5 46.5V73H21Z"
        fill="#FFFFFF"
      />
      {/* Subtle geometric facet highlight on the right diagonal */}
      <path
        d="M47.5 46.8L59 27.4C59.9 25.9 61.5 25 63.2 25H70C72.2 25 74 26.8 74 29V73H62.5V46.5L50.8 65.5C50.1 66.7 48.8 67.3 47.5 67.3V46.8Z"
        fill="#FFFFFF"
        fillOpacity="0.16"
      />

      {/* Signature gold editorial accent dot */}
      <circle cx="81" cy="70" r="11" fill={`url(#${dotHaloId})`} />
      <circle cx="81" cy="70" r="5.5" fill="#F5C542" />
    </svg>
  )
}
