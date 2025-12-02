/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Use Inter font (Vite default)
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        // New Light Mode Color Palette
        'primary': '#4f46e5', // Indigo-600 for primary buttons/accents
        'secondary': '#10b981', // Emerald-500 for secondary elements (e.g., scores)
        'background-light': '#f8fafc', // Slate-50 - Primary background
        'card-light': '#ffffff', // White for cards/components
        'text-dark': '#1e293b', // Slate-800 - Main text
        'text-muted': '#64748b', // Slate-500 - Secondary text
      },
    },
  },
  plugins: [],
}