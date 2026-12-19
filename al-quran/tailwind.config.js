 export default {
  content: ["./index.html", "./src/*/.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#18181B",
        secondary: "#3F3F46",
        background: "#FAFAFA",
        card: "#FFFFFF",
        borderSoft: "#E4E4E7",
        text: "#27272A",
        accent: "#D4AF37",
        accentDark: "#B8962E"
      },
      fontFamily: {
        heading: ["Poppins", "sans-serif"],
        body: ["Inter", "sans-serif"]
      }
    }
  },
  plugins: []
}