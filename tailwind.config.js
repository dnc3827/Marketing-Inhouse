/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // ── Kinetic Dark Palette ─────────────────────────────────────────
      colors: {
        'bg-primary':    '#0A0A0B',
        'bg-secondary':  '#111113',
        'bg-card':       '#16161A',
        'border-subtle': '#242428',
        'kinetic-green': '#86C232',
        'kinetic-glow':  'rgba(134,194,50,0.15)',
        'text-primary':  '#EAEAEA',
        'text-secondary':'#A1A1AA',
        'text-muted':    '#52525B',
      },
      // ── Typography ──────────────────────────────────────────────────
      fontFamily: {
        sans: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      // ── Max-width container ─────────────────────────────────────────
      maxWidth: {
        '7xl': '1280px',
      },
      // ── Custom box shadows ──────────────────────────────────────────
      boxShadow: {
        'glow-green':  '0 0 24px rgba(134,194,50,0.25)',
        'glow-subtle': '0 0 12px rgba(134,194,50,0.10)',
        'card':        '0 4px 24px rgba(0,0,0,0.40)',
      },
      // ── Custom border-radius ─────────────────────────────────────────
      borderRadius: {
        'xl2': '1rem',
        'xl3': '1.5rem',
      },
      // ── Backdrop blur ────────────────────────────────────────────────
      backdropBlur: {
        'glass': '12px',
      },
    },
  },
  plugins: [],
}
