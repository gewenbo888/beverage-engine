import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // warm espresso void — the museum-dark substrate
        ink: {
          950: "#0a0705",
          900: "#0f0b07",
          800: "#16100a",
          700: "#211910",
          600: "#2f2417",
          500: "#41331f",
        },
        // ivory / cream — text on warm dark
        cream: {
          50: "#f7f1e6",
          100: "#ede3d2",
          200: "#dac9ad",
          300: "#bda981",
          500: "#8d7c61",
          700: "#4d4131",
        },
        // gold / honey — the luminous primary, sugar & light
        gold: {
          600: "#c2941f",
          500: "#e3b341",
          400: "#f0c860",
          300: "#f6dc94",
        },
        // tea — jade green
        tea: {
          600: "#3f8f55",
          500: "#4fa86b",
          400: "#6fc08a",
          300: "#9bd9a8",
        },
        // coffee — roasted sienna amber
        coffee: {
          600: "#a4661f",
          500: "#c9863f",
          400: "#e0a85f",
          300: "#f0c98a",
        },
        // wine — crimson burgundy
        wine: {
          600: "#8f2a45",
          500: "#b23a5b",
          400: "#cf5a78",
          300: "#e591a8",
        },
        // water — aqua
        water: {
          600: "#2a8a98",
          500: "#3aa8b8",
          400: "#5fc9d6",
          300: "#9fe0e8",
        },
        // cocoa — deep brown
        cocoa: {
          500: "#8a5a3c",
          400: "#a87450",
        },
      },
      fontFamily: {
        display: ['"Fraunces"', "ui-serif", "Georgia", "serif"],
        serif: ['"Spectral"', "ui-serif", "Georgia", "serif"],
        sans: ['"Manrope"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
        zh: ['"Noto Serif SC"', "serif"],
      },
      boxShadow: {
        panel: "inset 0 1px 0 rgba(246,220,148,0.06), 0 24px 60px -28px rgba(0,0,0,0.96)",
        glow: "0 0 40px -8px rgba(227,179,65,0.5)",
        glowtea: "0 0 36px -8px rgba(79,168,107,0.5)",
        glowwine: "0 0 36px -8px rgba(178,58,91,0.5)",
        glowwater: "0 0 36px -8px rgba(58,168,184,0.5)",
      },
    },
  },
  plugins: [],
};

export default config;
