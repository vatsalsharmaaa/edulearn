/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        fitBg: '#f4f6fa',
        fitCard: '#ffffff',
        fitPurple: '#6c5ce7',
        fitPurpleDark: '#5b4bc4',
        fitCoral: '#ff7a59',
        fitCoralDark: '#e56847',
        fitSky: '#d0f0fd',
        fitSkyText: '#0284c7',
        fitLavender: '#f3e8ff',
        fitLavenderText: '#7c3aed',
        fitDarkText: '#1e293b',
        fitSubText: '#64748b',
        fitMint: '#10b981',
        // Dark Mode tokens
        darkBg: '#0f172a',
        darkCard: '#1e293b',
        darkBorder: '#334155',
        darkText: '#f8fafc',
        darkSubText: '#94a3b8',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      }
    },
  },
  plugins: [],
}
