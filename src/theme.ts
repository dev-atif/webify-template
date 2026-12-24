import { createTheme } from "@groooh/react-native-webify/tokens";

export const appTheme = createTheme({
  mode: "dark",

  fontFamily: {
    sans: "Parkinsans",
    serif: "Parkinsans",
    mono: "JetBrains Mono",
  },

 

  colors: {
    primary: "#C99570", // Champagne gold
    secondary: "#B9B7BB", // Muted gray
    success: "#8FE3C4", // Mint
    warning: "#FFB86B", // Amber
    error: "#FF8A80", // Coral red
    gray: "#8F8C95", // Neutral gray
    light: "#FFFFFF", // White
    dark: "#000000", // Pure black
  },

  semantic: {
    background: {
      canvas: "#000000", // Main screen background
      surface: "#171619", // Cards, search and bottom bar
    },

    text: {
      brand: "#C99570", // Gold accent
      primary: "#FFFFFF", // Main headings
      secondary: "#B9B7BB",
      link: "#C99570",
    },

    border: {
      default: "#29272B",
      strong: "#555158",
      focus: "#C99570",
    },
  },
});
