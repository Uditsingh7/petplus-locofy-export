/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "gray-0": "#fff",
        "gray-900": "#1a1a1a",
        "gray-200": "#ccc",
        "gray-50": "#f2f2f2",
        "gray-950": "#000",
        "gray-100": "#e5e5e5",
        "gray-800": "#333",
        "colors-border-border-primary": "#d0d5dd",
        "colors-pink": "#ff2d55",
        "brand-50": "#f3ebfe",
        "brand-100": "#e8d7fd",
        "brand-500": "#8a38f5",
        "colors-blue": "#007aff",
        "colors-teal": "#30b0c7",
        lightgray: {
          100: "rgba(204, 204, 204, 0.09)",
        },
        thistle: {
          100: "#cfbde3",
        },
        lavender: "#d9d1e6",
      },
      spacing: {
        "spacing-lg": "12px",
        "spacing-md": "8px",
        "num-131": "131px",
        "num-200": "200px",
        "num-75": "75px",
        "num-47": "47px",
        "num-1": "1px solid #ccc",
        "num-2": "1px solid #e5e5e5",
        "num-3": "1px solid #d0d5dd",
        "num-4": "1px solid #e8d7fd",
        "num-5": "1px solid #cfbde3",
        "num-6": "1px solid #8a38f5",
      },
      fontFamily: {
        "overused-grotesk": "Overused Grotesk",
        "plus-jakarta-sans": "Plus Jakarta Sans",
      },
      borderRadius: {
        "radius-full": "9999px",
        "spacing-lg": "12px",
        "radius-md": "8px",
        "spacing-xs": "4px",
        "num-999": "999px",
        "num-24": "24px",
      },
      padding: {
        "num-0": "0",
        "num-16": "16px",
        "num-01": "0px",
        "num-8": "8px",
        "num-6": "6px",
        "num-10": "10px",
        "num-11": "11px",
        "num-4": "4px",
        "num-12": "12px",
        "num-3": "3px",
        "num-7": "7px",
        "num-9": "9px",
      },
    },
    fontSize: {
      "num-16": "16px",
      "num-12": "12px",
      "num-14": "14px",
      "num-20": "20px",
      "num-10": "10px",
    },
    lineHeight: {
      "num-19": "19px",
    },
    screens: {
      lg: {
        raw: "screen and (max-width: 1200px)",
      },
    },
  },
  corePlugins: {
    preflight: false,
  },
};
