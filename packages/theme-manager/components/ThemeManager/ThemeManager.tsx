import React, { useState, useEffect } from "react";
import { View, ScrollView, Appearance } from "react-native";
import { Switch, Checkbox, Text, Card, Divider, useTheme } from "react-native-paper";
import { ThemeManagerProps } from "./ThemeManager.types";
import { styles } from "./styles";

export const ThemeManager: React.FC<ThemeManagerProps> = ({
  initialUseSystemTheme = true,
  initialTheme = "light",
  onThemeChange,
}) => {
  const theme = useTheme();
  const [useSystemTheme, setUseSystemTheme] = useState(initialUseSystemTheme);
  const [manualTheme, setManualTheme] = useState<"light" | "dark">(initialTheme);
  const [systemTheme, setSystemTheme] = useState<"light" | "dark">(
    Appearance.getColorScheme() === "dark" ? "dark" : "light"
  );

  useEffect(() => {
    const subscription = Appearance.addChangeListener(({ colorScheme }) => {
      setSystemTheme(colorScheme === "dark" ? "dark" : "light");
    });

    return () => subscription.remove();
  }, []);

  const currentTheme = useSystemTheme ? systemTheme : manualTheme;

  useEffect(() => {
    onThemeChange?.(currentTheme, useSystemTheme);
  }, [currentTheme, useSystemTheme, onThemeChange]);

  const handleSystemThemeToggle = (value: boolean) => {
    setUseSystemTheme(value);
  };

  const handleManualThemeToggle = (value: boolean) => {
    setManualTheme(value ? "dark" : "light");
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      <Card style={[styles.card, { backgroundColor: theme.colors.surface }]}>
        <Card.Content>
          <Text
            variant="headlineSmall"
            style={[styles.title, { color: theme.colors.onSurface }]}
          >
            Theme Settings
          </Text>
          <Text
            variant="bodyMedium"
            style={[styles.description, { color: theme.colors.onSurface }]}
          >
            Customize your app's appearance
          </Text>

          <Divider style={styles.divider} />

          <View style={styles.settingRow}>
            <View style={styles.settingContent}>
              <Text
                variant="titleMedium"
                style={[styles.settingTitle, { color: theme.colors.onSurface }]}
              >
                Use System Theme
              </Text>
              <Text
                variant="bodySmall"
                style={[styles.settingDescription, { color: theme.colors.onSurface }]}
              >
                Automatically match your device's theme
              </Text>
            </View>
            <Checkbox
              status={useSystemTheme ? "checked" : "unchecked"}
              onPress={() => handleSystemThemeToggle(!useSystemTheme)}
            />
          </View>

          <Divider style={styles.divider} />

          <View style={styles.settingRow}>
            <View style={styles.settingContent}>
              <Text
                variant="titleMedium"
                style={[styles.settingTitle, { color: theme.colors.onSurface }]}
              >
                Dark Mode
              </Text>
              <Text
                variant="bodySmall"
                style={[styles.settingDescription, { color: theme.colors.onSurface }]}
              >
                {useSystemTheme
                  ? `System theme: ${systemTheme === "dark" ? "Dark" : "Light"}`
                  : "Manually toggle dark mode"}
              </Text>
            </View>
            <Switch
              value={currentTheme === "dark"}
              onValueChange={handleManualThemeToggle}
              disabled={useSystemTheme}
            />
          </View>

          <Divider style={styles.divider} />

          <View
            style={[
              styles.infoContainer,
              {
                backgroundColor: theme.colors.surfaceVariant,
              },
            ]}
          >
            <Text
              variant="bodySmall"
              style={[styles.infoText, { color: theme.colors.onSurfaceVariant }]}
            >
              Current theme: {currentTheme === "dark" ? "Dark" : "Light"}
            </Text>
            {useSystemTheme && (
              <Text
                variant="bodySmall"
                style={[styles.infoText, { color: theme.colors.onSurfaceVariant }]}
              >
                Following system preference
              </Text>
            )}
          </View>
        </Card.Content>
      </Card>
    </ScrollView>
  );
};

