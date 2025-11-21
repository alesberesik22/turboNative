import { StyleSheet, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { ReactNativePaperExample } from "@repo/react-native-paper-example";

export default function Paper() {
  return (
    <View style={styles.container}>
      <ReactNativePaperExample title="React Native Paper Example" />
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

