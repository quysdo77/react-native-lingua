/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // Brand primaries
        primary: "#6C4EF5",
        "primary-deep": "#5B3BF6",
        secondary: "#4D88FF",
        accent: "#21C168",

        // Semantic
        success: "#21C168",
        warning: "#FFCB00",
        streak: "#FF8A00",
        error: "#FF4D4F",
        info: "#4D88FF",

        // Neutrals
        foreground: "#001328",
        muted: "#6B7280",
        border: "#E5E7EB",
        surface: "#F6F7FB",
        background: "#FFFFFF",
      },

      fontFamily: {
        sans: ["Poppins-Regular"],
        poppins: ["Poppins-Regular"],
        "poppins-medium": ["Poppins-Medium"],
        "poppins-semibold": ["Poppins-SemiBold"],
        "poppins-bold": ["Poppins-Bold"],
      },

      fontSize: {
        h1: [32, { lineHeight: 38 }],
        h2: [24, { lineHeight: 31 }],
        h3: [20, { lineHeight: 26 }],
        h4: [16, { lineHeight: 22 }],
        "body-lg": [16, { lineHeight: 26 }],
        "body-md": [14, { lineHeight: 22 }],
        "body-sm": [13, { lineHeight: 21 }],
        caption: [11, { lineHeight: 15 }],
      },

      borderRadius: {
        "4xl": 32,
      },
    },
  },
  plugins: [],
};
