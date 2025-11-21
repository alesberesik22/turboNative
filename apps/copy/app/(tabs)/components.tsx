import { StyleSheet, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { CoreComponentsExample } from "@repo/core-components-example";

export default function Components() {
  return (
    <View style={styles.container}>
      <CoreComponentsExample title="Core Components Example" />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
});

