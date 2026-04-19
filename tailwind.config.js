/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#F2CF4F",
        dark: "#253B37",
        secondary: "#202020",
        body: "#434343",
        "bg-light": "#F1F1F1",
      },
      fontFamily: {
        manrope: ["Manrope", "sans-serif"],
        sans: ["Manrope", "sans-serif"],
      },
      letterSpacing: {
        widest2: "4px",
        widest3: "2px",
      },
    },
  },
  plugins: [],
};
