import { StyleSheet, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { BackgroundProcessExample } from "@repo/background-process-example";
// import { useBattery } from "@repo/expo-native-calls";
export default function Background() {
    
  return (
    <View style={styles.container}>
      <BackgroundProcessExample title="Background Process Example" />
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

