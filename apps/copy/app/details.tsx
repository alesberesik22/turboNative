import { StyleSheet, View, Text, ScrollView } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Button } from "react-native-paper";

export default function Details() {
  const params = useLocalSearchParams();
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Details Page</Text>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Route Parameters:</Text>
          {Object.keys(params).length > 0 ? (
            Object.entries(params).map(([key, value]) => (
              <Text key={key} style={styles.paramText}>
                {key}: {String(value)}
              </Text>
            ))
          ) : (
            <Text style={styles.paramText}>No parameters passed</Text>
          )}
        </View>

        <View style={styles.section}>
          <Button
            mode="contained"
            onPress={() => router.back()}
            style={styles.button}
          >
            Go Back
          </Button>
          
          <Button
            mode="outlined"
            onPress={() => router.push("/(tabs)")}
            style={styles.button}
          >
            Go to Home
          </Button>

          <Button
            mode="outlined"
            onPress={() => router.push({
              pathname: "/details",
              params: { id: Date.now().toString(), name: "Updated" }
            })}
            style={styles.button}
          >
            Navigate with New Params
          </Button>
        </View>

        <View style={styles.section}>
          <Text style={styles.description}>
            This is a details page demonstrating Expo Router navigation.
            You can pass parameters through the route and access them using
            useLocalSearchParams().
          </Text>
        </View>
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
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 20,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 10,
  },
  paramText: {
    fontSize: 16,
    marginBottom: 5,
    color: "#666",
  },
  button: {
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: "#666",
  },
});

