import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
} from "react-native";
import * as ExpoImagePicker from "expo-image-picker";

export interface ImagePickerProps {
  /**
   * Callback function called when an image is selected
   * @param uri - The URI of the selected image
   */
  onImageSelected?: (uri: string) => void;
  /**
   * Button text for picking image
   */
  buttonText?: string;
  /**
   * Whether to allow editing the image after selection
   */
  allowsEditing?: boolean;
  /**
   * Aspect ratio for image cropping (only applies when allowsEditing is true)
   */
  aspect?: [number, number];
  /**
   * Image quality (0-1, only applies to compressed images)
   */
  quality?: number;
}

/**
 * ImagePicker component for selecting images from phone gallery or camera
 */
export function ImagePicker({
  onImageSelected,
  buttonText = "Pick an image",
  allowsEditing = false,
  aspect = [4, 3],
  quality = 1,
}: ImagePickerProps) {
  const [image, setImage] = useState<string | null>(null);
  const [status, requestPermission] = ExpoImagePicker.useMediaLibraryPermissions();

  const pickImage = async () => {
    // Request permission if not granted
    if (status?.status !== "granted") {
      const permissionResult = await requestPermission();
      if (!permissionResult.granted) {
        Alert.alert(
          "Permission Required",
          "We need access to your photos to pick an image."
        );
        return;
      }
    }

    try {
      const result = await ExpoImagePicker.launchImageLibraryAsync({
        mediaTypes: ExpoImagePicker.MediaTypeOptions.Images,
        allowsEditing,
        aspect,
        quality,
      });

      if (!result.canceled && result.assets[0]) {
        const selectedImage = result.assets[0].uri;
        setImage(selectedImage);
        onImageSelected?.(selectedImage);
      }
    } catch (error) {
      Alert.alert("Error", "Failed to pick image. Please try again.");
      console.error("ImagePicker error:", error);
    }
  };

  const takePhoto = async () => {
    // Request camera permission
    const cameraStatus = await ExpoImagePicker.requestCameraPermissionsAsync();
    if (!cameraStatus.granted) {
      Alert.alert(
        "Permission Required",
        "We need access to your camera to take a photo."
      );
      return;
    }

    try {
      const result = await ExpoImagePicker.launchCameraAsync({
        allowsEditing,
        aspect,
        quality,
      });

      if (!result.canceled && result.assets[0]) {
        const selectedImage = result.assets[0].uri;
        setImage(selectedImage);
        onImageSelected?.(selectedImage);
      }
    } catch (error) {
      Alert.alert("Error", "Failed to take photo. Please try again.");
      console.error("Camera error:", error);
    }
  };

  const showImageOptions = () => {
    Alert.alert(
      "Select Image",
      "Choose an option",
      [
        {
          text: "Camera",
          onPress: takePhoto,
        },
        {
          text: "Gallery",
          onPress: pickImage,
        },
        {
          text: "Cancel",
          style: "cancel",
        },
      ],
      { cancelable: true }
    );
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button} onPress={showImageOptions}>
        <Text style={styles.buttonText}>{buttonText}</Text>
      </TouchableOpacity>

      {image && (
        <View style={styles.imageContainer}>
          <Image source={{ uri: image }} style={styles.image} />
          <TouchableOpacity
            style={styles.removeButton}
            onPress={() => {
              setImage(null);
              onImageSelected?.("");
            }}
          >
            <Text style={styles.removeButtonText}>Remove Image</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    alignItems: "center",
  },
  button: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  imageContainer: {
    marginTop: 16,
    alignItems: "center",
  },
  image: {
    width: 300,
    height: 300,
    borderRadius: 8,
    marginBottom: 12,
    resizeMode: "cover",
  },
  removeButton: {
    backgroundColor: "#FF3B30",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  removeButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
});

