/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sao: {
          bg: '#0f172a',      // Deep slate night
          surface: '#1e293b', // Frosted glass slate
          border: '#334155',  // Subtle structural lines
          text: '#f8fafc',    // Crisp white
          blue: '#93c5fd',    // Pastel ice blue
          mint: '#86efac',    // Pastel mint green
          purple: '#d8b4fe',  // Pastel lavender
          peach: '#fdba74',   // Warm pastel peach
          pink: '#f9a8d4'     // Soft pastel pink
        }
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        mono: ['"Share Tech Mono"', 'monospace'],
      }
    },
  },
  plugins: [],
}