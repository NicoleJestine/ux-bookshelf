import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#181714",
        paper: "#f3f0e8",
        acid: "#d8ff52",
      },
      boxShadow: {
        book: "0 18px 28px rgba(20, 18, 14, 0.22), -5px 3px 7px rgba(20, 18, 14, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
