/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "Inter", "Helvetica", "Arial", "sans-serif"],
      },
      colors: {
        ink: {
          950: "#0A0B0E",
          900: "#0F1116",
          800: "#151823",
          700: "#1C2130"
        },
        pearl: {
          50: "#FAFAFA",
          100: "#F2F2F2",
          200: "#EAEAEA"
        }
      },
      boxShadow: {
        soft: "0 20px 60px rgba(0,0,0,0.22)",
        lift: "0 16px 40px rgba(0,0,0,0.18)",
      },
      borderRadius: {
        "2xl": "1.25rem",
        "3xl": "1.75rem"
      }
    },
  },
  plugins: [],
};
