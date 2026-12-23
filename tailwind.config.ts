import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#132C46",
        paper: "#FAF8F2",
        teal: "#00695F",
        brass: "#B68C47",
        ink: "#202C38"
      }
    }
  },
  plugins: []
};

export default config;
