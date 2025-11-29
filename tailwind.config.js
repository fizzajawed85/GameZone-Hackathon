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
        'gaming-black': '#0A0A0A',
        'gaming-purple': '#2A003F',
        'gaming-blue': '#00E5FF',
        'gaming-pink': '#FF0099',
        'gaming-yellow': '#F2FF3D',
      },
      fontFamily: {
        'gaming': ['Orbitron', 'sans-serif'],
      },
      keyframes: {
        'bg-slide': {
          '0%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
          '100%': { 'background-position': '0% 50%' },
        },
      },
      animation: {
        'bg-slide': 'bg-slide 5s linear infinite',
      },
      backgroundSize: {
        '200%': '200% 100%',
      },
    },
  },
  plugins: [],
}
