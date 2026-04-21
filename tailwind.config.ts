import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#10201a",
        moss: "#264536",
        leaf: "#547a63",
        sand: "#f4eee3",
        clay: "#d79d6f",
        cream: "#fffaf2"
      },
      boxShadow: {
        card: "0 24px 60px rgba(16, 32, 26, 0.08)"
      },
      backgroundImage: {
        "root-grid":
          "radial-gradient(circle at top, rgba(255, 250, 242, 0.9), rgba(255, 250, 242, 0.25) 40%, transparent 70%), linear-gradient(120deg, rgba(215, 157, 111, 0.16), rgba(84, 122, 99, 0.08))"
      }
    }
  },
  plugins: []
};

export default config;
