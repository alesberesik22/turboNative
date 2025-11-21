import { Tabs } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTheme } from "react-native-paper";

export default function TabsLayout() {
  const theme = useTheme();
  
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.onSurfaceVariant,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
        },
        headerStyle: {
          backgroundColor: theme.colors.surface,
        },
        headerTintColor: theme.colors.onSurface,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarLabel: "Home",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="home" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="paper"
        options={{
          title: "Paper",
          tabBarLabel: "Paper",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="palette" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="components"
        options={{
          title: "Components",
          tabBarLabel: "Components",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="view-grid" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="comparison"
        options={{
          title: "Comparison",
          tabBarLabel: "Comparison",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="compare" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="background"
        options={{
          title: "Background",
          tabBarLabel: "Background",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="map-marker-path" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="api-integration"
        options={{
          title: "API Integration",
          tabBarLabel: "API",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="api" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="biometrics"
        options={{
          title: "Biometrics",
          tabBarLabel: "Biometrics",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="fingerprint" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="camera"
        options={{
          title: "Camera",
          tabBarLabel: "Camera",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="camera" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="image-picker"
        options={{
          title: "Image Picker",
          tabBarLabel: "Image Picker",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="image" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="maps"
        options={{
          title: "Maps",
          tabBarLabel: "Maps",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="map" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="kanban"
        options={{
          title: "Kanban Board",
          tabBarLabel: "Kanban",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="view-column" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="platform-specific"
        options={{
          title: "Platform Specific",
          tabBarLabel: "Platform",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="cellphone" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="theme"
        options={{
          title: "Theme",
          tabBarLabel: "Theme",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="theme-light-dark" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarLabel: "Settings",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="cog" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}

