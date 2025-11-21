import { Stack } from "expo-router";
import { PaperProvider } from "react-native-paper";

const AppLayout = () => {
  return (
    <PaperProvider>
      <Stack
        screenOptions={{
          headerShown: true,
        }}
      >
        <Stack.Screen
          name="(tabs)"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="details"
          options={{
            title: "Details",
            presentation: "card",
          }}
        />
      </Stack>
    </PaperProvider>
  );
};

export default AppLayout;
