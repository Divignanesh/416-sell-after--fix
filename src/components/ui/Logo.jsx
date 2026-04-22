/**
 * 416 Fix2Sell brand logo — SVG component
 * Matches the logo in the original Fix2Sell screenshots:
 *   large "416" + circular badge with house icon + "Fix2Sell" text
 *
 * Props:
 *   size    — controls overall scale (default 'md')
 *   dark    — true = white text (for dark/red backgrounds)
 *   stacked — true = stack "416" over badge (for footer)
 */

const SIZES = {
  sm: { four16: 28, badge: 22, label: 8,  sub: 6  },
  md: { four16: 38, badge: 30, label: 10, sub: 7  },
  lg: { four16: 56, badge: 42, label: 13, sub: 9  },
  xl: { four16: 80, badge: 58, label: 17, sub: 11 },
}

export default function Logo({ size = 'md', dark = false, className = '' }) {
  const s      = SIZES[size] || SIZES.md
  const inkCol = dark ? '#FFFFFF' : '#0A0A0A'

  return (
    <span className={`inline-flex items-center gap-1.5 select-none ${className}`} aria-label="416 Fix2Sell">

      {/* "416" wordmark */}
      <span
        style={{
          fontFamily: "'Poppins', system-ui, sans-serif",
          fontWeight: 900,
          fontSize:   s.four16,
          lineHeight: 1,
          color:      inkCol,
          letterSpacing: '-0.03em',
        }}
      >
        416
      </span>

      {/* Circle badge */}
      <span style={{ position: 'relative', display: 'inline-flex' }}>
        <svg
          width={s.badge}
          height={s.badge}
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Circle border */}
          <circle cx="20" cy="20" r="19" stroke="#CC1417" strokeWidth="2" fill="white" />

          {/* House icon */}
          <path
            d="M20 10 L28 17 L28 28 L23 28 L23 22 L17 22 L17 28 L12 28 L12 17 Z"
            fill="#CC1417"
          />
          <rect x="18" y="22" width="4" height="6" fill="white" />

          {/* "Fix2Sell" text inside circle */}
          <text
            x="20"
            y="36"
            textAnchor="middle"
            fontFamily="'Poppins', system-ui, sans-serif"
            fontWeight="800"
            fontSize="6"
            fill="#CC1417"
            letterSpacing="0.3"
          >
            Fix2Sell
          </text>
        </svg>
      </span>

    </span>
  )
}
