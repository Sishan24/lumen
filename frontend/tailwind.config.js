/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#FDFCF9',
          100: '#FAF8F5',
          200: '#F4EFEA',
          300: '#EBE3DA',
          DEFAULT: '#FCFBF7'
        },
        lumen: {
          blue: '#3B82F6',
          sky: '#38BDF8',
          lavender: '#A78BFA',
          pink: '#F472B6',
          mint: '#34D399',
          gold: '#FBBF24',
          surface: '#FFFFFF',
          dark: '#1E293B',
          muted: '#64748B'
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Poppins', 'Inter', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(148, 163, 184, 0.12), 0 2px 6px -1px rgba(148, 163, 184, 0.08)',
        'elevated': '0 10px 30px -4px rgba(148, 163, 184, 0.16), 0 4px 12px -2px rgba(148, 163, 184, 0.08)',
        'glow-blue': '0 0 25px -5px rgba(59, 130, 246, 0.3)',
        'glow-lavender': '0 0 25px -5px rgba(167, 139, 250, 0.3)'
      }
    },
  },
  plugins: [],
}
