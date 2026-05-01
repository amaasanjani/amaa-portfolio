/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#07060b',
          50: '#12101a',
          100: '#1a1624',
        },
        sakura: {
          DEFAULT: '#f472b6',
          dim: '#be185d',
          glow: '#fda4af',
        },
        blade: {
          DEFAULT: '#dc2626',
          deep: '#7f1d1d',
        },
      },
      fontFamily: {
        heading: ['"Syne"', 'system-ui', 'sans-serif'],
        display: ['"Bebas Neue"', 'system-ui', 'sans-serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'grid-fade':
          'linear-gradient(to bottom, rgba(7,6,11,0.92), rgba(7,6,11,0.98)), radial-gradient(ellipse 80% 50% at 50% -20%, rgba(244,114,182,0.25), transparent)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
}
