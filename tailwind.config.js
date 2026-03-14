/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}', // ✅ C'est la ligne la plus importante, elle est correcte.
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        background: '#020617',        
        surface: '#0f172a', // ✅ Ces couleurs doivent être reconnues
        surfaceHighlight: '#1e293b',
        primary: '#0EA5E9',           
        primaryGlow: '#d8b4fe',
        textSecondary: '#94a3b8',
      },
    },
  },
  plugins: [],
}