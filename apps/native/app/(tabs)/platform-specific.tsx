import React from "react";
import { StatusBar, ScrollView, View, StyleSheet } from "react-native";
import { PlatformSpecificExample } from "@repo/platform-specific-example";
import { useAppTheme } from "../../contexts/ThemeContext";

export default function PlatformSpecificPage() {
  const { theme } = useAppTheme();

  return (
    <>
      <StatusBar
        barStyle={theme.dark ? "light-content" : "dark-content"}
        backgroundColor={theme.colors.surface}
      />
      <ScrollView
        style={[styles.container, { backgroundColor: theme.colors.background }]}
        contentContainerStyle={styles.contentContainer}
      >
        <View style={styles.content}>
          <PlatformSpecificExample title="Platform-Specific Features" />
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
  },
  content: {
    flex: 1,
  },
});

