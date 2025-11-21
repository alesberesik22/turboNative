import React from "react";
import { StatusBar, View, StyleSheet } from "react-native";
import { BiometricsExample } from "@repo/biometrics-example";
import { useAppTheme } from "../../contexts/ThemeContext";

export default function BiometricsPage() {
  const { theme } = useAppTheme();

  return (
    <>
      <StatusBar
        barStyle={theme.dark ? "light-content" : "dark-content"}
        backgroundColor={theme.colors.surface}
      />
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <BiometricsExample title="Biometrics & Security" />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

