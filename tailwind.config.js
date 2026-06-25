/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        binance: {
          bg: '#0B0E11',
          card: '#1E2329',
          yellow: '#F0B90B',
          green: '#0ECB81',
          red: '#F6465D',
          text: '#EAECEF',
          textMuted: '#848E9C',
          border: '#2B3139',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
