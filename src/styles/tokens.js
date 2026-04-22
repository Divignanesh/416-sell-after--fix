/**
 * 416 Fix2Sell — Design Tokens
 * Single source of truth. Tailwind config mirrors these values.
 * ONE accent color: red. Black + white base.
 */
export const COLORS = {
  accent:        '#CC1417',   // primary red — all CTAs, highlights, stats
  accentHover:   '#A8100F',   // darker red on hover
  accentLight:   '#FFF0F0',   // very light red tint for bg panels
  accentMuted:   '#E84C4E',   // slightly softer red for secondary elements

  ink:           '#0A0A0A',   // near-black — headings, logo
  inkSoft:       '#333333',   // dark text — subheadings
  inkMuted:      '#666666',   // body paragraph text
  inkFaint:      '#999999',   // captions, placeholders

  white:         '#FFFFFF',
  surfaceAlt:    '#F7F7F7',   // off-white section bg
  border:        '#E5E5E5',   // card borders, dividers
}

export const FONT = {
  sans:    'Inter, system-ui, sans-serif',
  heading: 'Poppins, system-ui, sans-serif',
}

export const RADIUS = {
  sm: '0.375rem',
  md: '0.625rem',
  lg: '0.875rem',
}
