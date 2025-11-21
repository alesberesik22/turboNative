export interface ThemeManagerProps {
  /**
   * Initial state for using system theme
   * @default true
   */
  initialUseSystemTheme?: boolean;
  /**
   * Initial manual theme (used when system theme is disabled)
   * @default "light"
   */
  initialTheme?: "light" | "dark";
  /**
   * Callback when theme changes
   * @param theme - Current theme ("light" or "dark")
   * @param useSystemTheme - Whether system theme is enabled
   */
  onThemeChange?: (theme: "light" | "dark", useSystemTheme: boolean) => void;
}

