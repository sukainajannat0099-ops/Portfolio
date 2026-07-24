/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#050505',
        'bg-soft': '#0a0a0b',
        accent: {
          DEFAULT: '#4f8cff',
          soft: 'rgba(79, 140, 255, 0.12)',
        },
        accent2: {
          DEFAULT: '#8b5cf6',
          soft: 'rgba(139, 92, 246, 0.12)',
        },
        ink: {
          DEFAULT: '#f5f5f7',
          soft: '#a1a1aa',
          muted: '#71717a',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
        mono: ['"Space Grotesk"', 'monospace'],
      },
      borderRadius: {
        '2xl': '20px',
        '3xl': '28px',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
