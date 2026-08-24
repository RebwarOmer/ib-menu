/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ibyte: {
          bg: '#0b0f19',
          card: '#131927',
          border: '#1e293d',
          accent: '#7c3aed',
          glow: '#6366f1',
          text: '#f8fafc',
          muted: '#94a3b8'
        }
      }
    },
  },
  plugins: [],
}
