import { StyleSheet, View, Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Card } from "react-native-paper";

export default function Comparison() {
  return (
    <ScrollView style={styles.scrollContainer}>
      <View style={styles.container}>
        <Text style={styles.title}>SafeAreaView Comparison</Text>
        <Text style={styles.subtitle}>
          Compare the difference between using SafeAreaView and not using it
        </Text>

        <Card style={styles.card}>
          <Card.Content>
            <Text style={styles.cardTitle}>With SafeAreaView</Text>
            <Text style={styles.cardDescription}>
              This content is wrapped in SafeAreaView, so it respects the safe
              areas (notches, status bar, home indicator, etc.)
            </Text>
            <SafeAreaView style={styles.safeAreaExample} edges={["top", "bottom"]}>
              <View style={styles.exampleContent}>
                <Text style={styles.exampleText}>
                  This content is inside SafeAreaView
                </Text>
                <View style={styles.colorBox}>
                  <Text style={styles.colorBoxText}>Safe Area</Text>
                </View>
              </View>
            </SafeAreaView>
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Content>
            <Text style={styles.cardTitle}>Without SafeAreaView</Text>
            <Text style={styles.cardDescription}>
              This content is NOT wrapped in SafeAreaView, so it may be hidden
              behind notches, status bars, or home indicators
            </Text>
            <View style={styles.unsafeAreaExample}>
              <View style={styles.exampleContent}>
                <Text style={styles.exampleText}>
                  This content is NOT inside SafeAreaView
                </Text>
                <View style={[styles.colorBox, styles.unsafeColorBox]}>
                  <Text style={styles.colorBoxText}>Unsafe Area</Text>
                </View>
              </View>
            </View>
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Content>
            <Text style={styles.cardTitle}>Key Differences</Text>
            <View style={styles.differencesList}>
              <Text style={styles.differenceItem}>
                • SafeAreaView automatically adjusts for device safe areas
              </Text>
              <Text style={styles.differenceItem}>
                • Without SafeAreaView, content may be hidden behind system UI
              </Text>
              <Text style={styles.differenceItem}>
                • SafeAreaView is especially important on devices with notches
              </Text>
              <Text style={styles.differenceItem}>
                • You can control which edges to respect with the edges prop
              </Text>
            </View>
          </Card.Content>
        </Card>
      </View>
      <StatusBar style="auto" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  container: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#333",
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    marginBottom: 24,
  },
  card: {
    marginBottom: 20,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 8,
    color: "#333",
  },
  cardDescription: {
    fontSize: 14,
    color: "#666",
    marginBottom: 16,
    lineHeight: 20,
  },
  safeAreaExample: {
    backgroundColor: "#e8f5e9",
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "#4caf50",
    minHeight: 150,
  },
  unsafeAreaExample: {
    backgroundColor: "#ffebee",
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "#f44336",
    minHeight: 150,
  },
  exampleContent: {
    padding: 16,
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
  exampleText: {
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 12,
    color: "#333",
  },
  colorBox: {
    backgroundColor: "#4caf50",
    padding: 16,
    borderRadius: 8,
    width: "100%",
    alignItems: "center",
  },
  unsafeColorBox: {
    backgroundColor: "#f44336",
  },
  colorBoxText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  differencesList: {
    marginTop: 8,
  },
  differenceItem: {
    fontSize: 14,
    color: "#666",
    marginBottom: 8,
    lineHeight: 20,
  },
});

