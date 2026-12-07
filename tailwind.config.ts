import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        field: "#1a2039",
        paper: "#212846",
        deeper: "#141930",
        rose: "#f9a3c0",
        faded: "#b9879c",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
      },
      maxWidth: {
        site: "1200px",
        measure: "36rem",
      },
    },
  },
  plugins: [],
};

export default config;
