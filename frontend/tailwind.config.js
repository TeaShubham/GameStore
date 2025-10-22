export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'game-purple': '#7e3af2',
        'game-pink': '#e879f9',
        'game-indigo-dark': '#312e81',
      },
      fontFamily: {
        orbitron: ['Orbitron', 'monospace', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
