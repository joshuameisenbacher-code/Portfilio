import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx,mdx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#f5f2eb",
        ink: "#171715",
        moss: "#526b57"
      }
    }
  },
  plugins: []
};

export default config;
