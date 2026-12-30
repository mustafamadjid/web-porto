/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bricolage Grotesque"', "system-ui", "sans-serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
      },
      colors: {
        paper: "#ECE6DD",
        cream: "#F6F2EC",
        sand: "#DDD3C3",
        ink: "#2F3035",
        muted: "#585960",
        sage: "#A9BAA2",
        clay: "#D2A38F",
        sky: "#A4B6C6",
        wheat: "#DBC48D",
        mauve: "#BEA9B8",
        night: "#383A41",
        rust: "#85503D",
      },
      boxShadow: {
        soft: "0 18px 40px -22px rgba(47, 48, 53, 0.35)",
        lift: "0 30px 60px -28px rgba(47, 48, 53, 0.45)",
      },
    },
  },
  plugins: [],
};
