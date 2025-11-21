import React from "react";
import { StatusBar, View, StyleSheet } from "react-native";
import { ApiIntegrationExample } from "@repo/api-integration-example";
import { useAppTheme } from "../../contexts/ThemeContext";

export default function ApiIntegrationPage() {
  const { theme } = useAppTheme();

  return (
    <>
      <StatusBar
        barStyle={theme.dark ? "light-content" : "dark-content"}
        backgroundColor={theme.colors.surface}
      />
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <ApiIntegrationExample title="API Integration Demo" />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

