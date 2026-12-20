import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: "#0B1120",
          card: "#131C31",
          accent: "#38BDF8",
          semicon: "#10B981",
          info: "#818CF8",
        },
      },
    },
  },
  plugins: [],
};
export default config;