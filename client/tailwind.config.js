/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        graphite: {
          DEFAULT: '#2B3137',
          light: '#363E45',
          dark: '#20272D',
          darker: '#151B20',
        },
        blue: {
          50: '#EBF5FB',
          100: '#D6EBFA',
          200: '#A8D4F2',
          300: '#5BB0E5',
          400: '#1A94D0',
          500: '#0A87CC',
          600: '#087FC4',
          700: '#0069A8',
          800: '#005080',
          900: '#003A5C',
        },
        orange: {
          50: '#FFF5EB',
          100: '#FFE8D1',
          200: '#FFD0A3',
          300: '#FFB06B',
          400: '#FF8C33',
          500: '#FF6A00',
          600: '#E55F00',
          700: '#CC5500',
          800: '#994000',
          900: '#662B00',
        },
        silver: {
          DEFAULT: '#AEB5B9',
          light: '#D5DADD',
          dark: '#7F8C94',
        },
        divider: '#E5E7EB',
      },
      fontFamily: {
        heading: ['Manrope', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      container: {
        center: true,
        padding: {
          DEFAULT: '1rem',
          sm: '1.5rem',
          lg: '2rem',
        },
        screens: {
          sm: '640px',
          md: '768px',
          lg: '1024px',
          xl: '1280px',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.2s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-5px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}
