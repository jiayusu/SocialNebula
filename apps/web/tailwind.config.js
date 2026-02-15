/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        nebula: {
          dark: '#0a0a0f',
          surface: '#12121a',
          primary: '#9370DB',
          secondary: '#6495ED',
          accent: '#FFA500',
          anxiety: '#6495ED',
          excitement: '#FFA500',
          resonance: '#9370DB',
        },
        strata: {
          surface: '#FF4500',
          weathered: '#8B7D6B',
          mineral: '#40E0D0',
          fossil: '#708090',
        },
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'drift': 'drift 20s linear infinite',
      },
      keyframes: {
        drift: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100vw)' },
        },
      },
    },
  },
  plugins: [],
}
