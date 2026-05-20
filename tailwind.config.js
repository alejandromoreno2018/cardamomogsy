/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        moss: {
          50: '#f5f7f0',
          100: '#e8eed9',
          200: '#d2ddb5',
          300: '#b3c587',
          400: '#8fa958',
          500: '#6b8a3a',
          600: '#566e2e',
          700: '#435727',
          800: '#374623',
          900: '#2f3c20',
          950: '#171f0e',
        },
        sage: {
          50: '#f7f8f3',
          100: '#edf0e3',
          200: '#d7dfc8',
          300: '#b9c9a0',
          400: '#96ae75',
          500: '#769255',
          600: '#5c7541',
          700: '#485d34',
          800: '#3b4b2c',
          900: '#324027',
          950: '#182212',
        },
        earth: {
          50: '#fdf9f0',
          100: '#f8f0d9',
          200: '#f0ddb0',
          300: '#e6c47d',
          400: '#daa74a',
          500: '#d19030',
          600: '#b97226',
          700: '#985521',
          800: '#7c4421',
          900: '#66391e',
          950: '#381c0c',
        },
        cream: '#faf8f3',
        parchment: '#f5f0e8',
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['DM Sans', 'system-ui', 'sans-serif'],
        accent: ['Cormorant Garamond', 'Georgia', 'serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.8s ease-out forwards',
        'fade-in': 'fadeIn 1s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
}
