import defaultTheme from "tailwindcss/defaultTheme";

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  variants: {
    extend: {
      display: ["group-hover"],
    },
  },
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter var", ...defaultTheme.fontFamily.sans],
      },
      animation: {
        bounce200: "bounce 1s infinite 100ms",
        bounce400: "bounce 1s infinite 200ms",
        "logo-scroll": "logo-scroll 30s linear infinite",
        "fade-in": "fade-in 0.5s ease-out",
      },
      keyframes: {
        "logo-scroll": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      transitionDuration: {
        2000: "2000ms", // 2000ms is equivalent to 2 seconds
      },
      blur: {
        "4xl": "72px",
        "5xl": "96px",
        "6xl": "128px",
        "7xl": "160px",
      },
    },
  },
  // extend: {
  //   display: ["group-hover"],
  // },
  plugins: [require("@tailwindcss/forms")],
};
