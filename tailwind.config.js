/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#FAFAFC',
        surface: '#FFFFFF',
        'surface-alt': '#F3F4F8',
        ink: {
          DEFAULT: '#0B0F19',
          body: '#475467',
          muted: '#667085',
          subtle: '#98A2B3',
        },
        brand: {
          purple: '#6927FF',
          'purple-hover': '#591EE5',
          'purple-tint': '#F3EEFF',
          blue: '#0070F3',
          obsidian: '#0D111C',
        },
        border: {
          subtle: '#EEF0F4',
          default: '#E5E7EB',
          strong: '#D0D5DD',
        },
      },
      fontFamily: {
        sans: ['Inter', '"Plus Jakarta Sans"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        card: '0px 4px 20px -2px rgba(16, 24, 40, 0.05), 0px 2px 6px -1px rgba(16, 24, 40, 0.02)',
        'card-hover': '0px 20px 32px -4px rgba(16, 24, 40, 0.08), 0px 6px 14px -2px rgba(16, 24, 40, 0.03)',
        'dark-btn': '0px 6px 18px rgba(13, 17, 28, 0.22)',
        'purple-glow': '0px 8px 24px rgba(105, 39, 255, 0.28)',
      },
      keyframes: {
        cursorBlink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(-3px)' },
          '50%': { transform: 'translateY(3px)' },
        },
      },
      animation: {
        'cursor-blink': 'cursorBlink 1.1s infinite step-start',
        'float-slow': 'floatSlow 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
