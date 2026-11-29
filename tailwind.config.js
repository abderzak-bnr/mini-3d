/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: "#DC2626", // Deep appetizing red
          redDark: "#B91C1C",
          redLight: "#FEF2F2",
          redBorder: "#FECACA",
          bg: "#F9FAFB", // Soft warm off-white
          surface: "#FFFFFF",
          text: "#111827", // Charcoal black
          muted: "#6B7280", // Medium gray
          border: "#E5E7EB", // Subtle border
          borderLight: "#F3F4F6",
          badgeBg: "#FFFBEB",
          badgeBorder: "#FDE68A",
          badgeText: "#92400E"
        }
      },
      fontFamily: {
        cairo: ['Cairo', 'Tajawal', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 1px 3px 0 rgba(0, 0, 0, 0.05), 0 1px 2px -1px rgba(0, 0, 0, 0.05)',
        'card-hover': '0 4px 6px -1px rgba(0, 0, 0, 0.07), 0 2px 4px -2px rgba(0, 0, 0, 0.05)',
        'red-btn': '0 2px 4px rgba(220, 38, 38, 0.25)',
      }
    },
  },
  plugins: [],
}
