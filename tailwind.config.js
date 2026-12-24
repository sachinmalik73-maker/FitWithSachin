/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', '"Noto Sans Devanagari"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#eefbf3',
          100: '#d5f5e1',
          200: '#aeeac7',
          300: '#7ad8a4',
          400: '#44be7e',
          500: '#1f9f60',
          600: '#15804c',
          700: '#12663f',
          800: '#125134',
          900: '#10432c',
        },
        saffron: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
        },
      },
      boxShadow: {
        soft: '0 2px 14px rgba(16, 67, 44, 0.06)',
        card: '0 4px 20px rgba(15, 23, 42, 0.05)',
      },
    },
  },
  plugins: [],
};
