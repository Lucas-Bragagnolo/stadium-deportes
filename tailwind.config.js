/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Paleta de colores inspirada en básquet
          primary: {
            50: '#FFF5F5',
            100: '#FFE3E3',
            200: '#FFBDBD',
            300: '#FF9B9B',
            400: '#F86A6A',
            500: '#FE3333', // Rojo principal
            600: '#E12D39',
            700: '#CF1124',
            800: '#AB091E',
            900: '#8A041A',
          },
        secondary: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a', // Negro/gris oscuro
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Montserrat', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}