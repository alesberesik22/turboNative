import { StyleSheet, View, Text, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Button, Switch, List } from "react-native-paper";
import { useState } from "react";

export default function Settings() {
  const router = useRouter();
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Settings</Text>
        
        <View style={styles.section}>
          <List.Section>
            <List.Item
              title="Notifications"
              description="Enable push notifications"
              right={() => (
                <Switch
                  value={notifications}
                  onValueChange={setNotifications}
                />
              )}
            />
            <List.Item
              title="Dark Mode"
              description="Toggle dark theme"
              right={() => (
                <Switch
                  value={darkMode}
                  onValueChange={setDarkMode}
                />
              )}
            />
          </List.Section>
        </View>

        <View style={styles.section}>
          <Button
            mode="contained"
            onPress={() => router.push("/details")}
            style={styles.button}
          >
            Go to Details
          </Button>
          
          <Button
            mode="outlined"
            onPress={() => router.push("/(tabs)")}
            style={styles.button}
          >
            Go to Home
          </Button>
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
  button: {
    marginBottom: 10,
  },
});

