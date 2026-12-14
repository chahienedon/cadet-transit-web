import type { Config } from "tailwindcss";

// Brand colours sampled from the CADET logo (see phase-1/brand).
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1rem", lg: "2rem" }, screens: { "2xl": "1280px" } },
    extend: {
      colors: {
        brand: {
          50: "#EEF6FB",
          100: "#D6EAF5",
          200: "#A9D2E8",
          300: "#2A86B5",
          500: "#19688F",
          700: "#0C4A6F",
          900: "#072F47",
          950: "#041E2E",
        },
        accent: {
          50: "#FDF0F0",
          500: "#E5484B",
          600: "#D83538",
          700: "#B82A2D",
        },
      },
      fontFamily: {
        sans: ["var(--font-cairo)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #2A86B5 0%, #0C4A6F 100%)",
      },
      keyframes: {
        dash: { to: { strokeDashoffset: "-40" } },
        "fade-up": { from: { opacity: "0", transform: "translateY(16px)" }, to: { opacity: "1", transform: "none" } },
        marquee: { to: { transform: "translateX(-50%)" } },
      },
      animation: {
        dash: "dash 1.6s linear infinite",
        "fade-up": "fade-up .7s ease-out both",
        marquee: "marquee 60s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
