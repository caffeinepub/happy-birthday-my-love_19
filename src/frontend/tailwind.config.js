import typography from "@tailwindcss/typography";
import containerQueries from "@tailwindcss/container-queries";
import animate from "tailwindcss-animate";

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["index.html", "src/**/*.{js,ts,jsx,tsx,html,css}"],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "oklch(var(--border))",
        input: "oklch(var(--input))",
        ring: "oklch(var(--ring) / <alpha-value>)",
        background: "oklch(var(--background))",
        foreground: "oklch(var(--foreground))",
        primary: {
          DEFAULT: "oklch(var(--primary) / <alpha-value>)",
          foreground: "oklch(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "oklch(var(--secondary) / <alpha-value>)",
          foreground: "oklch(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "oklch(var(--destructive) / <alpha-value>)",
          foreground: "oklch(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "oklch(var(--muted) / <alpha-value>)",
          foreground: "oklch(var(--muted-foreground) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "oklch(var(--accent) / <alpha-value>)",
          foreground: "oklch(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "oklch(var(--popover))",
          foreground: "oklch(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "oklch(var(--card))",
          foreground: "oklch(var(--card-foreground))",
        },
        chart: {
          1: "oklch(var(--chart-1))",
          2: "oklch(var(--chart-2))",
          3: "oklch(var(--chart-3))",
          4: "oklch(var(--chart-4))",
          5: "oklch(var(--chart-5))",
        },
        sidebar: {
          DEFAULT: "oklch(var(--sidebar))",
          foreground: "oklch(var(--sidebar-foreground))",
          primary: "oklch(var(--sidebar-primary))",
          "primary-foreground": "oklch(var(--sidebar-primary-foreground))",
          accent: "oklch(var(--sidebar-accent))",
          "accent-foreground": "oklch(var(--sidebar-accent-foreground))",
          border: "oklch(var(--sidebar-border))",
          ring: "oklch(var(--sidebar-ring))",
        },
        // Brand-specific
        gold: "#C9A35A",
        "gold-deep": "#8A6A33",
        blush: "#E88AA8",
        plum: "#7A4A67",
        lavender: "#B9A0C9",
        "cake-panel": "#7B6A8E",
        cream: "#FBF2E6",
      },
      fontFamily: {
        script: ["Dancing Script", "Great Vibes", "cursive"],
        "great-vibes": ["Great Vibes", "cursive"],
        serif: ["Playfair Display", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        "2xl": "1rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgba(0,0,0,0.05)",
        romantic: "0 8px 32px rgba(122, 74, 103, 0.2), 0 2px 8px rgba(122, 74, 103, 0.1)",
        gold: "0 4px 20px rgba(201, 163, 90, 0.3)",
        polaroid: "0 8px 24px rgba(0,0,0,0.15), 0 2px 6px rgba(0,0,0,0.1)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "float-up": {
          "0%,100%": { transform: "translateY(0) rotate(0deg)", opacity: "0.9" },
          "50%":     { transform: "translateY(-18px) rotate(3deg)", opacity: "1" },
        },
        "balloon-bob": {
          "0%,100%": { transform: "translateY(0px) rotate(-3deg)" },
          "50%":     { transform: "translateY(-20px) rotate(3deg)" },
        },
        "sparkle-twinkle": {
          "0%,100%": { opacity: "0.2", transform: "scale(0.8)" },
          "50%":     { opacity: "1",   transform: "scale(1.2)" },
        },
        "heart-float": {
          "0%,100%": { transform: "translateY(0) scale(1) rotate(-5deg)", opacity: "0.9" },
          "50%":     { transform: "translateY(-25px) scale(1.1) rotate(5deg)", opacity: "1" },
        },
        "candle-flicker": {
          "0%,100%": { transform: "scaleX(1) scaleY(1) rotate(0deg)", opacity: "1" },
          "15%":     { transform: "scaleX(0.85) scaleY(1.15) rotate(-4deg)", opacity: "0.9" },
          "30%":     { transform: "scaleX(1.1) scaleY(0.9) rotate(4deg)", opacity: "1" },
          "60%":     { transform: "scaleX(1.05) scaleY(0.95) rotate(2deg)", opacity: "1" },
        },
        "text-shimmer": {
          "0%":   { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        "fade-in-up": {
          from: { opacity: "0", transform: "translateY(30px)" },
          to:   { opacity: "1", transform: "translateY(0)" },
        },
        "scale-in": {
          from: { opacity: "0", transform: "scale(0.9)" },
          to:   { opacity: "1", transform: "scale(1)" },
        },
        "glow-pulse": {
          "0%,100%": { boxShadow: "0 0 12px 4px rgba(232,138,168,0.4)" },
          "50%":     { boxShadow: "0 0 28px 10px rgba(201,163,90,0.5)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "float-up": "float-up 4s ease-in-out infinite",
        "balloon-bob": "balloon-bob 3.5s ease-in-out infinite",
        "sparkle": "sparkle-twinkle 2s ease-in-out infinite",
        "heart-float": "heart-float 3s ease-in-out infinite",
        "candle-flicker": "candle-flicker 0.8s ease-in-out infinite",
        "text-shimmer": "text-shimmer 4s linear infinite",
        "fade-in-up": "fade-in-up 0.8s ease-out forwards",
        "scale-in": "scale-in 0.6s ease-out forwards",
        "glow-pulse": "glow-pulse 2.5s ease-in-out infinite",
      },
    },
  },
  plugins: [typography, containerQueries, animate],
};
