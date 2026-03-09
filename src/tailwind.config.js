/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Luxury Color Palette
        primary: {
          DEFAULT: '#0a0a0a', // Deep Midnight Black
          light: '#1a1a1a',
        },
        gold: {
          light: '#FBF5B7',
          DEFAULT: '#D4AF37', // Classic Metallic Gold
          dark: '#AA771C',
          muted: 'rgba(212, 175, 55, 0.2)', // For glass borders
        },
        accent: {
          blue: '#1e3a8a', // Deep Blue for Professional touch
          emerald: '#064e3b', // Rich Green for Income
          rose: '#881337', // Rich Red for Expenses
        }
      },
      backgroundImage: {
        // Gold Gradient for Buttons and Accents
        'gold-gradient': "linear-gradient(45deg, #BF953F, #FCF6BA, #B38728, #FBF5B7, #AA771C)",
        'glass-gradient': "linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))",
      },
      boxShadow: {
        // Luxury Glows
        'gold-glow': '0 0 20px rgba(212, 175, 55, 0.3)',
        'glass-shadow': '0 8px 32px 0 rgba(0, 0, 0, 0.8)',
      },
      fontFamily: {
      
        display: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}