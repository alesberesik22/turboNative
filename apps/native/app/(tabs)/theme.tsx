import { StyleSheet, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { ThemeManager } from "@repo/theme-manager";
import { useTheme, Card, Text, Button } from "react-native-paper";
import { useAppTheme } from "../../contexts/ThemeContext";

export default function ThemePage() {
  const paperTheme = useTheme();
  const { themeMode, useSystemTheme, setUseSystemTheme, setThemeMode } = useAppTheme();

  const handleThemeChange = (theme: "light" | "dark", useSystem: boolean) => {
    setUseSystemTheme(useSystem);
    if (!useSystem) {
      setThemeMode(theme);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: paperTheme.colors.background }]}>
      <ThemeManager
        initialUseSystemTheme={useSystemTheme}
        initialTheme={themeMode}
        onThemeChange={handleThemeChange}
      />
      
      {/* Demo section showing theme colors */}
      <View style={styles.demoSection}>
        <Card style={[styles.demoCard, { backgroundColor: paperTheme.colors.surface }]}>
          <Card.Content>
            <Text variant="titleLarge" style={{ color: paperTheme.colors.onSurface }}>
              Theme Preview
            </Text>
            <Text variant="bodyMedium" style={{ color: paperTheme.colors.onSurface, marginTop: 8 }}>
              This card shows how components look with the current theme.
            </Text>
            <View style={styles.buttonContainer}>
              <Button
                mode="contained"
                style={[styles.button, { backgroundColor: paperTheme.colors.primary }]}
                labelStyle={{ color: paperTheme.colors.onPrimary }}
              >
                Primary Button
              </Button>
              <Button
                mode="outlined"
                style={styles.button}
                textColor={paperTheme.colors.primary}
              >
                Outlined Button
              </Button>
            </View>
            <View
              style={[
                styles.colorBox,
                { backgroundColor: paperTheme.colors.secondary },
              ]}
            >
              <Text style={{ color: paperTheme.colors.onSecondary }}>
                Secondary Color
              </Text>
            </View>
          </Card.Content>
        </Card>
      </View>

      <StatusBar style={themeMode === "dark" ? "light" : "dark"} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  demoSection: {
    padding: 16,
    paddingTop: 0,
  },
  demoCard: {
    marginBottom: 16,
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 12,
    marginTop: 16,
    flexWrap: "wrap",
  },
  button: {
    flex: 1,
    minWidth: 120,
  },
  colorBox: {
    padding: 16,
    borderRadius: 8,
    marginTop: 16,
    alignItems: "center",
  },
});

