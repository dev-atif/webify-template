import * as React from "react";
import { createTheme } from "@groooh/react-native-webify/tokens";
// --------------------------------------------------
// SHARED BRAND COLORS
// --------------------------------------------------
const sharedTheme = {
    fontFamily: {
        sans: "Parkinsans",
        serif: "Parkinsans",
        mono: "JetBrains Mono",
    },
    colors: {
        primary: "#0B4B89",
        secondary: "#F6CB58",
        success: "#65A875",
        warning: "#F4B942",
        error: "#D94722",
        gray: "#817773",
        light: "#FFFFFF",
        dark: "#382B29",
        star: "#F5A623",
        emptyStar: "#D5D5D5",
        muted: "#8B8B8B",
        searchBackground: "#F0F0F2",
    },
};
// --------------------------------------------------
// LIGHT THEME
// --------------------------------------------------
export const appTheme = createTheme({
    ...sharedTheme,
    mode: "light",
    semantic: {
        background: {
            canvas: "#F6F6F6",
            surface: "#FFFFFF",
            surfaceElevated: "#FFFFFF",
        },
        text: {
            brand: "#0B4B89",
            primary: "#382B29",
            secondary: "#817773",
            link: "#0B4B89",
        },
        border: {
            default: "#EAE5DF",
            strong: "#D8CEC5",
            focus: "#0B4B89",
        },
    },
});
// --------------------------------------------------
// DARK THEME
// --------------------------------------------------
export const darkAppTheme = createTheme({
    ...sharedTheme,
    mode: "dark",
    // Dark mode brand palette
    colors: {
        ...sharedTheme.colors,
        primary: "#4F90FF",
        secondary: "#E9B94B",
        success: "#79C58C",
        warning: "#FFD166",
        error: "#FF6B55",
        gray: "#A69A94",
        light: "#FFFFFF",
        dark: "#171311",
    },
    semantic: {
        background: {
            canvas: "#171311",
            surface: "#231C19",
            surfaceElevated: "#30241F",
        },
        text: {
            brand: "#FF784F",
            primary: "#F8EDE7",
            secondary: "#B9A9A0",
            link: "#FF906F",
        },
        border: {
            default: "#40312A",
            strong: "#594238",
            focus: "#FF784F",
        },
    },
});
