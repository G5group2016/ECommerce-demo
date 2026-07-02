/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      screens: {
        xs: '360px', // custom breakpoint for very small phones (320–359 raw, 360+ uses xs:)
      },
      colors: {
        primary: {
          light: '#f8fafc',
          dark: '#030712', // luxury deep black
        },
        royal: {
          50: '#f0f4ff',
          100: '#d9e2ff',
          500: '#2563eb', // Royal Blue
          600: '#1d4ed8',
          700: '#1e40af',
        },
        purple: {
          500: '#8b5cf6', // Deep Purple
          600: '#7c3aed',
          700: '#6d28d9',
        },
        accent: {
          orange: '#f97316', // Luxury Orange
          emerald: '#10b981', // Emerald Green
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Plus Jakarta Sans', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
        body: ['Manrope', 'sans-serif'],
      },
      backdropBlur: {
        xs: '2px',
        md: '12px',
        xl: '24px'
      },
      boxShadow: {
        'glass-light': '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
        'glass-dark': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'premium': '0 20px 40px -15px rgba(0, 0, 0, 0.1)',
      }
    },
  },
  plugins: [],
}
