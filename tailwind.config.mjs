/** @type {import("tailwindcss").Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        dark: "#0a0a0f",
        "dark-card": "#14141f",
        "dark-border": "#1e1e2e",
        gold: "#c9a84c",
        "gold-light": "#e2c97e",
        accent: "#5b9bd5",
        "text-primary": "#e8e6e3",
        "text-secondary": "#a1a1aa",
      },
      fontFamily: {
        sans: ["Noto Sans SC", "Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
