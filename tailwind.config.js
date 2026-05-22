/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./lib/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"DM Serif Display"', "serif"],
        body: ['"Plus Jakarta Sans"', "sans-serif"],
      },
      colors: {
        // Primary: Gold (Oro Brillante + Oro Viejo)
        brand: {
          50: "#FBF6E7",
          100: "#F5E9C2",
          200: "#EBD58A",
          300: "#E0BF52",
          400: "#D4A437", // Oro Brillante
          500: "#C19429",
          600: "#A37D22",
          700: "#8B6A1C", // Oro Viejo
          800: "#5C4815",
          900: "#3B2E0F",
        },
        // Secondary: Pink (Rosa Acento)
        accent: {
          50: "#FDF2F4",
          100: "#FBE4E8",
          200: "#F4C2CC",
          300: "#E8A1AE",
          400: "#D78A9A", // Rosa Acento
          500: "#C56F82",
          600: "#A8606E",
          700: "#874A57",
        },
        // Tertiary: Silver / Diamond
        silver: {
          light: "#E8E8E8",
          DEFAULT: "#C0C0C5",
          dark: "#8A8A90",
        },
        // Skin tone (Tono Piel)
        skin: "#F0C490",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "slide-up": "slideUp 0.5s ease-out forwards",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 3s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
