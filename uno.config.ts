import { defineConfig, presetUno, presetIcons } from "unocss";

export default defineConfig({
  presets: [
    presetUno(),
    presetIcons({
      scale: 1.2,
      warn: true,
    }),
  ],
  theme: {
    colors: {
      primary: {
        50: "#fafafa",
        100: "#f5f5f5",
        500: "#171717",
        600: "#0a0a0a",
        700: "#000000",
      },
      success: {
        50: "#fafafa",
        500: "#525252",
        600: "#404040",
      },
      gray: {
        50: "#fafafa",
        100: "#f5f5f5",
        200: "#e5e5e5",
        300: "#d4d4d4",
        400: "#a3a3a3",
        500: "#737373",
        600: "#525252",
        700: "#404040",
        800: "#262626",
        900: "#171717",
      },
    },
    animation: {
      "fade-in": "fadeIn 0.2s ease-in-out",
    },
    keyframes: {
      fadeIn: {
        from: { opacity: "0", transform: "translateY(10px)" },
        to: { opacity: "1", transform: "translateY(0)" },
      },
    },
  },
});
