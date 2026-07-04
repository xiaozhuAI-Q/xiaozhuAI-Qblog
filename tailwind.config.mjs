/** @type {import("tailwindcss").Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        "mondrian-red": "#E31E24",
        "mondrian-blue": "#1D4F91",
        "mondrian-yellow": "#F5D000",
        "mondrian-black": "#1A1A1A",
        "mondrian-white": "#F7F5F0",
        "mondrian-cream": "#F5F0E8",
      },
      fontFamily: {
        sans: ["Noto Sans SC", "Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};