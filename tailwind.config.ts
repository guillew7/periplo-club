import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#f7f3ed",
        ink: "#171717",
        mist: "#ece5dc",
        accent: "#7c6f64",
      },
      boxShadow: {
        editorial: "0 24px 80px rgba(0,0,0,0.08)",
      },
      maxWidth: {
        prose: "72ch",
      },
      letterSpacing: {
        editorial: "-0.03em",
      }
    },
  },
  plugins: [],
} satisfies Config;
