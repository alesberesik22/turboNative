import { StyleSheet, View, ScrollView } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useRouter } from "expo-router";
import { Button, Card, Text } from "react-native-paper";
import { RoutingExample } from "@repo/routing-example";

export default function Home() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text variant="headlineMedium" style={styles.title}>
          Native App Examples
        </Text>

        <Card style={styles.card}>
          <Card.Content>
            <Text variant="titleLarge" style={styles.cardTitle}>
              Quick Navigation
            </Text>
            <Button
              mode="contained"
              onPress={() => router.push("/details")}
              style={styles.button}
            >
              Go to Details
            </Button>
            <Button
              mode="outlined"
              onPress={() => router.push("/(tabs)/paper")}
              style={styles.button}
            >
              Go to Paper Example
            </Button>
            <Button
              mode="outlined"
              onPress={() => router.push("/(tabs)/components")}
              style={styles.button}
            >
              Go to Components Example
            </Button>
            <Button
              mode="outlined"
              onPress={() => router.push("/(tabs)/comparison")}
              style={styles.button}
            >
              Go to Comparison
            </Button>
            <Button
              mode="outlined"
              onPress={() => router.push("/(tabs)/settings")}
              style={styles.button}
            >
              Go to Settings
            </Button>
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Content>
            <Text variant="titleLarge" style={styles.cardTitle}>
              Routing Example
            </Text>
            <RoutingExample title="Expo Router Navigation" />
          </Card.Content>
        </Card>
      </View>
      <StatusBar style="auto" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  content: {
    padding: 20,
  },
  title: {
    fontWeight: "bold",
    marginBottom: 20,
  },
  card: {
    marginBottom: 20,
  },
  cardTitle: {
    marginBottom: 15,
  },
  button: {
    marginBottom: 10,
  },
});
