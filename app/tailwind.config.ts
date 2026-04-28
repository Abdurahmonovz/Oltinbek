// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1F2B6C",    // To'q ko'k (Asosiy sarlavhalar va tugmalar)
        secondary: "#159EEC",  // Och ko'k (Urg'u beruvchi rang)
        accent: "#BFD2F8",     // Fonlar va yengil elementlar uchun
        white: "#FFFFFF",
        textGrey: "#212121",   // Matn rangi
      },
      fontFamily: {
        yeseva: ["var(--font-yeseva)", "serif"],
        workSans: ["var(--font-work-sans)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;