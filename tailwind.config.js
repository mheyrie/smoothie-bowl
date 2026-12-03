/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        rubik: ["Rubik", "sans-serif"],
        inter: ["Inter", "sans-serif"],
        arima: ["Arima", "system-ui"],
        bricolage: ["'Bricolage Grotesque'", "sans-serif"],
        satoshi: ["Satoshi", "sans-serif"],
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-14px) rotate(-2deg)" },
        },
        rise: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        float: "float 5s ease-in-out infinite",
        rise: "rise 0.5s ease-out both",
      },
      colors: {
        PrimaryY: "#FFF7CF",
        SecondaryY: "#F5DE6E",
        PrimaryP: "#FFE1E2",
        SecondaryP: "#FCB1B4",
        PrimaryG: "#ECFFCC",
        SecondaryG: "#8FB351",
        PrimaryDp: "#FFCBEA",
        SecondaryDp: "#C976A7",
        HoverOne: "#D1BC5A",
        HoverTwo: "#C67679",
        HoverThr: "#5E8220",
        HoverFor: "#F1AEDC",
      },
    },
  },
  plugins: [],
};
