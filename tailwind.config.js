/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
      },
      colors: {
        brand: {
          50: "#fff8eb",
          100: "#feebc8",
          200: "#fcd9a0",
          300: "#fbbf61",
          400: "#f9a73a",
          500: "#f59e0b",
          600: "#dd8c0b",
          700: "#b27109",
          800: "#7d4f06",
          900: "#5a3905",
        },
        ink: {
          900: "#1f1d1a",
          700: "#3b3a37",
          500: "#6b6863",
          400: "#8a8782",
          300: "#bfbcb6",
          200: "#e6e3dc",
          100: "#f4f1ea",
          50: "#faf8f3",
        },
      },
      boxShadow: {
        card: "0 1px 2px rgba(0,0,0,0.04), 0 4px 12px rgba(0,0,0,0.06)",
        pill: "0 1px 2px rgba(0,0,0,0.10), 0 2px 6px rgba(0,0,0,0.12)",
      },
    },
  },
  plugins: [],
};
