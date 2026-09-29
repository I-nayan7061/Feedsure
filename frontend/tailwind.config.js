/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#087A55',
          dark: '#075E43',
          light: '#E8F7F0',
          secondary: '#0F766E',
          accent: '#84CC16',
        },
        canvas: {
          bg: '#F7FAF8',
          surface: '#FFFFFF',
          border: '#DCE7E2',
        },
        content: {
          primary: '#14231F',
          secondary: '#64748B',
        },
        status: {
          good: '#16A34A',
          goodBg: '#DCFCE7',
          moderate: '#D97706',
          moderateBg: '#FEF3C7',
          warning: '#EA580C',
          warningBg: '#FFEDD5',
          unsafe: '#DC2626',
          unsafeBg: '#FEE2E2',
          info: '#2563EB',
        }
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      borderRadius: {
        'card': '14px',
        'card-lg': '16px',
        'btn': '8px',
      },
      boxShadow: {
        'subtle': '0 1px 3px rgba(20, 35, 31, 0.05), 0 1px 2px rgba(20, 35, 31, 0.03)',
        'elevated': '0 4px 14px rgba(8, 122, 85, 0.08), 0 2px 6px rgba(20, 35, 31, 0.04)',
        'modal': '0 10px 25px -5px rgba(20, 35, 31, 0.15)',
      }
    },
  },
  plugins: [],
}
