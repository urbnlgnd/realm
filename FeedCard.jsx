import { SESSION_PALETTE } from '../lib/theme.js'

/**
 * DefaultAvatar
 * SVG gamer face: visor band, slit eyes, asymmetric smirk, crosshair forehead mark.
 * Colour palette is fixed per session via SESSION_PALETTE.
 *
 * Props:
 *   size    (number)  — diameter in px, default 36
 *   palette (object)  — override { a, b } gradient stops
 */
export default function DefaultAvatar({ size = 36, palette }) {
  const { a, b } = palette ?? SESSION_PALETTE
  const id = `av-${a.replace('#', '')}-${b.replace('#', '')}`

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ borderRadius: '50%', display: 'block', flexShrink: 0 }}
    >
      <defs>
        <linearGradient id={`${id}-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor={a} stopOpacity="0.25" />
          <stop offset="100%" stopColor={b} stopOpacity="0.15" />
        </linearGradient>
        <linearGradient id={`${id}-visor`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor={a} />
          <stop offset="100%" stopColor={b} />
        </linearGradient>
        <linearGradient id={`${id}-eye`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor={a} />
          <stop offset="100%" stopColor={b} />
        </linearGradient>
      </defs>

      {/* Background */}
      <rect width="80" height="80" rx="40" fill={`url(#${id}-bg)`} />
      <rect width="80" height="80" rx="40" fill="#0a0c18" fillOpacity="0.6" />

      {/* Subtle inner ring */}
      <circle cx="40" cy="40" r="37" stroke={a} strokeOpacity="0.18" strokeWidth="1" fill="none" />

      {/* Face silhouette */}
      <ellipse cx="40" cy="44" rx="20" ry="23" fill="#131628" />

      {/* Visor band */}
      <rect x="19" y="35" width="42" height="10" rx="3" fill={`url(#${id}-visor)`} fillOpacity="0.9" />

      {/* Eye slits in visor */}
      <rect x="24" y="37.5" width="13" height="5" rx="2.5" fill="#06070f" />
      <rect x="43" y="37.5" width="13" height="5" rx="2.5" fill="#06070f" />

      {/* Eye glow */}
      <rect x="24" y="37.5" width="13" height="5" rx="2.5" fill={`url(#${id}-eye)`} fillOpacity="0.7" />
      <rect x="43" y="37.5" width="13" height="5" rx="2.5" fill={`url(#${id}-eye)`} fillOpacity="0.7" />

      {/* Asymmetric smirk */}
      <path d="M33 55 Q38 59 46 56" stroke={a} strokeWidth="2" strokeLinecap="round" fill="none" strokeOpacity="0.8" />

      {/* Crosshair forehead mark */}
      <g opacity="0.7">
        {/* Horizontal */}
        <line x1="34" y1="25" x2="46" y2="25" stroke={b} strokeWidth="1.2" strokeLinecap="round" />
        {/* Vertical */}
        <line x1="40" y1="19" x2="40" y2="31" stroke={b} strokeWidth="1.2" strokeLinecap="round" />
        {/* Center dot */}
        <circle cx="40" cy="25" r="1.5" fill={b} />
        {/* Corner ticks */}
        <line x1="34" y1="23" x2="34" y2="27" stroke={b} strokeWidth="1" />
        <line x1="46" y1="23" x2="46" y2="27" stroke={b} strokeWidth="1" />
      </g>

      {/* Chin accent line */}
      <line x1="34" y1="63" x2="46" y2="63" stroke={a} strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.4" />
    </svg>
  )
}
