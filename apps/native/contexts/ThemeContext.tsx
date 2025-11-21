import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Appearance, ColorSchemeName } from "react-native";
import { MD3LightTheme, MD3DarkTheme, PaperProvider } from "react-native-paper";
import type { MD3Theme } from "react-native-paper";

type ThemeMode = "light" | "dark";

interface ThemeContextType {
  theme: MD3Theme;
  themeMode: ThemeMode;
  useSystemTheme: boolean;
  setUseSystemTheme: (value: boolean) => void;
  setThemeMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useAppTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useAppTheme must be used within ThemeProvider");
  }
  return context;
};

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [useSystemTheme, setUseSystemTheme] = useState(true);
  const [systemTheme, setSystemTheme] = useState<ColorSchemeName>(
    Appearance.getColorScheme()
  );
  const [manualTheme, setManualTheme] = useState<ThemeMode>("light");

  useEffect(() => {
    const subscription = Appearance.addChangeListener(({ colorScheme }) => {
      setSystemTheme(colorScheme);
    });

    return () => subscription.remove();
  }, []);

  const themeMode: ThemeMode = useSystemTheme
    ? systemTheme === "dark"
      ? "dark"
      : "light"
    : manualTheme;

  const theme = themeMode === "dark" ? MD3DarkTheme : MD3LightTheme;

  const setThemeMode = (mode: ThemeMode) => {
    setManualTheme(mode);
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        themeMode,
        useSystemTheme,
        setUseSystemTheme,
        setThemeMode,
      }}
    >
      <PaperProvider theme={theme}>{children}</PaperProvider>
    </ThemeContext.Provider>
  );
};

