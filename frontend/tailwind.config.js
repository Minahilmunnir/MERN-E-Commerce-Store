/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    screens: {
      xs:  "320px",
      sm:  "480px",
      md:  "768px",
      lg:  "1024px",
      xl:  "1280px",
      "2xl": "1440px",
      "3xl": "1920px",
      "4xl": "2560px",
    },
    extend: {
      fontSize: {
        "2xs": ["0.65rem", { lineHeight: "1rem" }],
      },
      spacing: {
        "safe-bottom": "env(safe-area-inset-bottom)",
      },
      maxWidth: {
        "8xl":  "88rem",
        "9xl":  "100rem",
        "10xl": "120rem",
      },
    },
  },
  plugins: [],
};
