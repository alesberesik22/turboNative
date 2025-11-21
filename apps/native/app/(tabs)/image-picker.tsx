import { StyleSheet, View, ScrollView } from "react-native";
import { StatusBar } from "expo-status-bar";
import { ImagePicker } from "@repo/image-picker-example";
import { Text } from "react-native-paper";

export default function ImagePickerPage() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text variant="headlineMedium" style={styles.title}>
          Image Picker Example
        </Text>
        <Text variant="bodyMedium" style={styles.description}>
          Pick an image from your gallery or take a photo with your camera.
        </Text>
        <View style={styles.pickerContainer}>
          <ImagePicker
            onImageSelected={(uri: string) => {
              if (uri) {
                console.log("Selected image URI:", uri);
              }
            }}
            buttonText="Select Image"
            allowsEditing={true}
            quality={0.8}
          />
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
    fontWeight: "bold",
    marginBottom: 10,
  },
  description: {
    marginBottom: 20,
    color: "#666",
  },
  pickerContainer: {
    marginTop: 10,
  },
});

