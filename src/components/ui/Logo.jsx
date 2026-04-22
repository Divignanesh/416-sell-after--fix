const LOGO_URL = '/416logo.png'

const HEIGHTS = { sm: 40, md: 52, lg: 72, xl: 96 }

export default function Logo({ size = 'md', dark = false, className = '' }) {
  const h = HEIGHTS[size] || HEIGHTS.md

  return (
    <img
      src={LOGO_URL}
      alt="416 Fix2Sell"
      height={h}
      style={{
        height: h,
        width: 'auto',
        display: 'inline-block',
        filter: dark ? 'brightness(0) invert(1)' : 'none',
      }}
      className={`select-none ${className}`}
    />
  )
}
