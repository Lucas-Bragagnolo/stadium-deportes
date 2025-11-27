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
          50: '#FAFAFA',
          100: '#F4F4F4',
          200: '#E5E5E5',
          300: '#D4D4D4',
          400: '#A3A3A3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717', // Gris oscuro puro
        }
      },
      fontFamily: {
        sans: ['Roboto', 'system-ui', 'sans-serif'],
        display: ['Anton', 'Montserrat', 'system-ui', 'sans-serif'],
      },
      animation: {
        'marquee': 'marquee 30s linear infinite',
        'fadeIn': 'fadeIn 0.2s ease-out',
        'slideDown': 'slideDown 0.2s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      }
    },
  },
  plugins: [],
}