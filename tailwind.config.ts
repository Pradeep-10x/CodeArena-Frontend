import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ["var(--font-mono)", "monospace"],
        body: ["var(--font-body)", "sans-serif"],
      },
      colors: {
        void: {
          DEFAULT: "#0A0A0F",
          deep: "#0E0E16",
        },
        surface: {
          DEFAULT: "#1A1A2E",
          raised: "#22223A",
          hover: "#2D2D4A",
        },
        "border-void": {
          DEFAULT: "#2D2D44",
          glow: "#3A3A55",
        },
        neon: {
          DEFAULT: "#00FFC2",
          dim: "#00CC9A",
        },
        coral: {
          DEFAULT: "#FF3366",
          dim: "#CC2952",
        },
        amber: "#FFAA00",
        cyan: "#00D4FF",
        "text-primary": "#E8E8F0",
        "text-secondary": "#8888A0",
        "text-muted": "#55556A",
        background: "var(--void-black)",
        foreground: "var(--text-primary)",
      },
      borderRadius: {
        lg: "var(--radius-lg)",
        md: "var(--radius)",
        sm: "calc(var(--radius) - 4px)",
        pill: "var(--radius-pill)",
      },
      boxShadow: {
        neon: "0 0 20px rgba(0,255,194,0.15), 0 0 40px rgba(0,255,194,0.1)",
        "neon-strong": "0 0 20px rgba(0,255,194,0.3), 0 0 60px rgba(0,255,194,0.15)",
        coral: "0 0 20px rgba(255,51,102,0.15)",
        glass: "0 4px 24px rgba(0,0,0,0.4)",
      },
      keyframes: {
        "caret-blink": {
          "0%,70%,100%": { opacity: "1" },
          "20%,50%": { opacity: "0" },
        },
        "pulse-neon": {
          "0%,100%": {
            boxShadow: "0 0 8px rgba(0,255,194,0.15), 0 0 16px rgba(0,255,194,0.1)",
          },
          "50%": {
            boxShadow: "0 0 4px rgba(0,255,194,0.1), 0 0 8px rgba(0,255,194,0.05)",
          },
        },
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "slide-up": {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in-right": {
          from: { opacity: "0", transform: "translateX(20px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
      },
      animation: {
        "caret-blink": "caret-blink 1.25s ease-out infinite",
        "pulse-neon": "pulse-neon 2s ease-in-out infinite",
        float: "float 4s ease-in-out infinite",
        "slide-up": "slide-up 0.6s ease-out both",
        "slide-in-right": "slide-in-right 0.5s ease-out both",
        "fade-in": "fade-in 0.4s ease-out both",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
