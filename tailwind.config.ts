import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./providers/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "var(--void-black)",
        "gradient-dark": "var(--gradient-dark)",
        "gradient-warm": "var(--gradient-warm)",
        "gradient-accent": "var(--gradient-accent)",
        "disc-outer": "var(--disc-outer)",
        "disc-groove": "var(--disc-groove)",
        "disc-label": "var(--disc-label)",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      spacing: {
        "hero-padding": "var(--hero-padding)",
      },
      transitionTimingFunction: {
        physical: "var(--ease-physical)",
      },
    },
  },
  plugins: [],
};

export default config;
