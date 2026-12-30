import React, { useState } from "react";
import { StatusBar } from "expo-status-bar";

import {
  useFonts,
  Parkinsans_400Regular,
  Parkinsans_500Medium,
  Parkinsans_600SemiBold,
  Parkinsans_700Bold,
} from "@expo-google-fonts/parkinsans";

import { Screen, ThemeProvider } from "@groooh/react-native-webify";

import { appTheme, darkAppTheme } from "./src/theme";
import { AppTabs } from "./src/components/AppTabs";

// --------------------------------------------------
// APP
// --------------------------------------------------

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const [fontsLoaded] = useFonts({
    Parkinsans: Parkinsans_400Regular,
    Parkinsans_400Regular,
    Parkinsans_500Medium,
    Parkinsans_600SemiBold,
    Parkinsans_700Bold,
  });

  if (!fontsLoaded) return null;

  const toggleTheme = () => {
    setIsDarkMode((previous) => !previous);
  };

  return (
    <ThemeProvider theme={appTheme}>
      <Screen scrollable={false} backgroundColor="#FFFFFF">
        <StatusBar style="dark" />
        <AppTabs />
      </Screen>
    </ThemeProvider>
  );
}
