import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Norwegian flag-inspired brand
        flag: {
          red: "#C8102E",
          "red-bright": "#E11D38",
          "red-dim": "#8E0B20",
          navy: "#00205B",
          "navy-deep": "#0A1240",
          white: "#FFFFFF",
        },
        // Dark mode foundation
        ink: {
          0: "#070709",
          1: "#0C0C10",
          2: "#13131A",
          3: "#1B1B24",
          4: "#26262F",
          5: "#3A3A45",
        },
        fog: {
          0: "#FFFFFF",
          1: "#E6E6EC",
          2: "#A6A6B2",
          3: "#6B6B78",
          4: "#4A4A55",
        },
        accent: {
          DEFAULT: "#C8102E",
          glow: "#E11D38",
          ice: "#5BC0EB",
          mint: "#3DDC97",
          amber: "#FFB547",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
        display: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      fontSize: {
        // Display sizes for hero
        "display-xl": ["clamp(3rem, 8vw, 6rem)", { lineHeight: "1.02", letterSpacing: "-0.04em", fontWeight: "700" }],
        "display-lg": ["clamp(2.5rem, 6vw, 4.5rem)", { lineHeight: "1.05", letterSpacing: "-0.035em", fontWeight: "700" }],
        "display-md": ["clamp(2rem, 4.5vw, 3.5rem)", { lineHeight: "1.1", letterSpacing: "-0.03em", fontWeight: "700" }],
      },
      spacing: {
        section: "8rem",
        "section-sm": "5rem",
      },
      backgroundImage: {
        "grid-fade": "radial-gradient(circle at 50% 0%, rgba(200,16,46,0.18) 0%, transparent 60%)",
        "noise": "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E\")",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "shimmer": "shimmer 2.5s linear infinite",
        "float": "float 6s ease-in-out infinite",
        "fade-in": "fadeIn 0.6s ease-out forwards",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        fadeIn: {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      boxShadow: {
        "glow-red": "0 0 60px -10px rgba(200,16,46,0.4)",
        "glow-soft": "0 0 40px -10px rgba(225,29,56,0.25)",
        "panel": "0 1px 0 rgba(255,255,255,0.04) inset, 0 0 0 1px rgba(255,255,255,0.06), 0 8px 24px rgba(0,0,0,0.4)",
      },
    },
  },
  plugins: [],
} satisfies Config;
