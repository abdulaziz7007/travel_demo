/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: "#FBF6ED",
          soft: "#F5EEDF",
          card: "#FFFDF8",
        },
        teal: {
          50: "#EAF4F3",
          100: "#DCEEEA",
          400: "#3E9C9A",
          500: "#1E6F73",
          600: "#175A5D",
          700: "#124547",
        },
        apricot: {
          100: "#FCE8D8",
          300: "#F3C296",
          400: "#EDA76D",
          500: "#E8935C",
          600: "#D97840",
        },
        sand: {
          100: "#F1E6D3",
          300: "#DEC79B",
          500: "#C9A15A",
        },
        ink: {
          DEFAULT: "#2E2A25",
          soft: "#5B5449",
          faint: "#9A9284",
        },
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        body: ["'Manrope'", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(46, 42, 37, 0.18)",
        card: "0 8px 24px -8px rgba(30, 111, 115, 0.18)",
        lift: "0 20px 50px -15px rgba(30, 111, 115, 0.35)",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
    },
  },
  plugins: [],
};
