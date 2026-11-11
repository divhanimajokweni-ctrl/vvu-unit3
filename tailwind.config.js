/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        vvu: {
          dark: '#0a0a0b',
          panel: '#141417',
          accent: '#00d4ff',
          accentDim: '#0066cc',
          text: '#e8e8ea',
          muted: '#8a8a92',
          danger: '#ff4d4d',
          ok: '#4ade80',
          warn: '#fbbf24',
        },
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'monospace'],
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'pulse-fast': 'pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'marble': 'marble 3s ease-in-out infinite',
      },
      keyframes: {
        marble: {
          '0%, 100%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(4px)' },
        },
      },
    },
  },
  plugins: [],
}
