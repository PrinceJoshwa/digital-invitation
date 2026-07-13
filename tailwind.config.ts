import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0a0a0a",
        panel: "#111110",
        hairline: "#2a2620",
        gold: {
          DEFAULT: "#D4AF37",
          light: "#FCF6BA",
          mid: "#BF953F",
          deep: "#8a6a20",
          ivory: "#F7EFD8",
        },
        emerald: {
          DEFAULT: "#2F5233",
          deep: "#1F3D26",
          light: "#7BA88A",
          mist: "#E8EFE6",
        },
        ivory: {
          DEFAULT: "#FBF8F1",
          deep: "#F3EEE2",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "serif"],
        cormorant: ["var(--font-cormorant)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      backgroundImage: {
        "gold-shine":
          "linear-gradient(115deg, #8a6a20 0%, #D4AF37 22%, #FCF6BA 45%, #BF953F 65%, #D4AF37 82%, #8a6a20 100%)",
        "gold-shine-soft":
          "linear-gradient(180deg, rgba(212,175,55,0.18) 0%, rgba(212,175,55,0.02) 100%)",
        "radial-vignette":
          "radial-gradient(120% 90% at 50% 0%, rgba(212,175,55,0.10) 0%, rgba(10,10,10,0) 55%)",
        "emerald-shine":
          "linear-gradient(115deg, #1F3D26 0%, #2F5233 30%, #7BA88A 50%, #2F5233 70%, #1F3D26 100%)",
        "emerald-radial-vignette":
          "radial-gradient(120% 90% at 50% 0%, rgba(47,82,51,0.10) 0%, rgba(251,248,241,0) 55%)",
      },
      boxShadow: {
        gold: "0 0 40px -10px rgba(212,175,55,0.35)",
        emerald: "0 0 40px -12px rgba(47,82,51,0.35)",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
        twinkle: {
          "0%,100%": { opacity: "0.2", transform: "scale(0.9)" },
          "50%": { opacity: "1", transform: "scale(1.15)" },
        },
      },
      animation: {
        shimmer: "shimmer 6s linear infinite",
        twinkle: "twinkle 3.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
