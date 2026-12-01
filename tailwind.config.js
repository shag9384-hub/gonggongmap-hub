/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          950: "#052e26",
          900: "#064e3b",
          800: "#065f46",
          700: "#047857",
          600: "#0d9488",
          500: "#10b981",
          200: "#a7f3d0",
          100: "#d1fae5",
          50: "#ecfdf5",
        },
        accent: {
          700: "#1d4ed8",
          600: "#2563eb",
          100: "#dbeafe",
          50: "#eff6ff",
        },
        violet: {
          700: "#6d28d9",
          600: "#7c3aed",
          100: "#ede9fe",
          50: "#f5f3ff",
        },
        amber: {
          700: "#b45309",
          600: "#d97706",
          100: "#fef3c7",
          50: "#fffbeb",
        },
        ink: {
          900: "#0f172a",
          800: "#1e293b",
          700: "#334155",
          600: "#475569",
          500: "#64748b",
          400: "#94a3b8",
          300: "#cbd5e1",
          200: "#e2e8f0",
          100: "#f1f5f9",
          50: "#f8fafc",
        },
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "Apple SD Gothic Neo",
          "Pretendard",
          "Noto Sans KR",
          "Malgun Gothic",
          "맑은 고딕",
          "Segoe UI",
          "Helvetica Neue",
          "Arial",
          "system-ui",
          "sans-serif",
        ],
      },
      boxShadow: {
        card: "0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px -16px rgba(15, 23, 42, 0.18)",
      },
    },
  },
  plugins: [],
};
