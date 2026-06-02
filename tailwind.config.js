/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        tech: {
          bg: '#020617',     // Slate-950
          dark: '#090d1f',   // Deep cyber navy blue
          card: '#0f172a',   // Slate-900 (cards background)
          cyan: '#06b6d4',   // Neon cyan
          blue: '#3b82f6',   // Neon blue
          accent: '#8b5cf6', // High tech purple
        }
      },
      boxShadow: {
        'neon-cyan': '0 0 15px rgba(6, 182, 212, 0.3)',
        'neon-cyan-glow': '0 0 25px rgba(6, 182, 212, 0.6)',
        'neon-blue': '0 0 15px rgba(59, 130, 246, 0.3)',
        'neon-blue-glow': '0 0 25px rgba(59, 130, 246, 0.6)',
      },
      backgroundImage: {
        'grid-pattern': "radial-gradient(circle, rgba(6, 182, 212, 0.07) 1px, transparent 1px)",
      }
    },
  },
  plugins: [],
}
