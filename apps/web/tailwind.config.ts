import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/modules/**/*.{ts,tsx}",
    "../../tests/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      boxShadow: {
        aura: "0 20px 80px -30px rgba(0,0,0,0.45)"
      }
    }
  },
  plugins: []
};

export default config;
