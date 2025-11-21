import React from "react";
import { StatusBar, View, StyleSheet } from "react-native";
import { CameraExample } from "@repo/camera-example";
import { useAppTheme } from "../../contexts/ThemeContext";

export default function CameraPage() {
  const { theme } = useAppTheme();

  return (
    <>
      <StatusBar
        barStyle={theme.dark ? "light-content" : "dark-content"}
        backgroundColor={theme.colors.surface}
      />
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <CameraExample title="Camera & Media" />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

