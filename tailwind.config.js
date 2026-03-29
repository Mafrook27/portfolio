/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "#a1faff",
          foreground: "#004346",
          container: "#00f4fe",
          "on-container": "#00575b",
          dim: "#00e5ee",
        },
        secondary: {
          DEFAULT: "#ff59e3",
          foreground: "#42003a",
          container: "#ad009b",
          "on-container": "#fff5f8",
          dim: "#ff59e3",
        },
        tertiary: {
          DEFAULT: "#cc7aff",
          foreground: "#2a0043",
          container: "#aa19f9",
          "on-container": "#ffffff",
          dim: "#af25fe",
        },
        surface: {
          DEFAULT: "#0e0e12",
          dim: "#0e0e12",
          bright: "#2c2b32",
        },
        "surface-container": {
          DEFAULT: "#19191e",
          lowest: "#000000",
          low: "#131318",
          high: "#1f1f25",
          highest: "#25252b",
        },
        outline: {
          DEFAULT: "#76757a",
          variant: "#48474c",
        },
      },
      fontFamily: {
        headline: ["Space Grotesk", "sans-serif"],
        body: ["Manrope", "sans-serif"],
        label: ["Plus Jakarta Sans", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
