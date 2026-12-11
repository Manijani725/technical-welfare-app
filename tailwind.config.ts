import type { Config } from "tailwindcss";
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: { colors: { teal1: "#0E7069", teal2: "#0D5E57", gold: "#FACC15" } } },
  plugins: []
} satisfies Config;
