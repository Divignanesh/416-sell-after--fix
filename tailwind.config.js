/** @type {import('tailwindcss').Config} */
// Single accent: red. All values mirror src/styles/tokens.js.
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: '#CC1417',
          hover:   '#A8100F',
          light:   '#FFF0F0',
          muted:   '#E84C4E',
        },
        ink: {
          DEFAULT: '#0A0A0A',
          soft:    '#333333',
          muted:   '#666666',
          faint:   '#999999',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          alt:     '#F7F7F7',
          border:  '#E5E5E5',
        },
      },
      fontFamily: {
        sans:    ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Poppins', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card:      '0 2px 8px rgba(0,0,0,0.07)',
        'card-lg': '0 8px 24px rgba(0,0,0,0.10)',
      },
    },
  },
  plugins: [],
}
