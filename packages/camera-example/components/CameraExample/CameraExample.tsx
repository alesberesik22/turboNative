import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView,
} from 'react-native';
import type { FC } from 'react';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Video, ResizeMode } from 'expo-av';
import { styles } from './CameraExample.styles';
import type { CameraExampleProps, CameraState } from './CameraExample.types';

export const CameraExample: FC<CameraExampleProps> = ({
  title = 'Camera & Media Example',
}) => {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);
  const [state, setState] = useState<CameraState>({
    hasPermission: null,
    type: 'back',
    isRecording: false,
    recordedVideoUri: null,
    capturedPhotoUri: null,
    error: null,
  });

  useEffect(() => {
    if (permission) {
      setState((prev) => ({ ...prev, hasPermission: permission.granted }));
    }
  }, [permission]);

  const handleRequestPermission = async () => {
    const result = await requestPermission();
    setState((prev) => ({ ...prev, hasPermission: result.granted }));
  };

  const toggleCameraType = () => {
    setState((prev) => ({
      ...prev,
      type: prev.type === 'back' ? 'front' : 'back',
    }));
  };

  const takePicture = async () => {
    if (!cameraRef.current) return;

    try {
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.8,
        base64: false,
      });

      if (photo) {
        setState((prev) => ({
          ...prev,
          capturedPhotoUri: photo.uri,
          error: null,
        }));
      }
    } catch (error) {
      setState((prev) => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Failed to take picture',
      }));
    }
  };

  const startRecording = async () => {
    if (!cameraRef.current) return;

    try {
      setState((prev) => ({ ...prev, isRecording: true, error: null }));
      const video = await cameraRef.current.recordAsync({
        maxDuration: 10,
        quality: '720p',
      });

      if (video) {
        setState((prev) => ({
          ...prev,
          recordedVideoUri: video.uri,
          isRecording: false,
        }));
      }
    } catch (error) {
      setState((prev) => ({
        ...prev,
        isRecording: false,
        error: error instanceof Error ? error.message : 'Failed to record video',
      }));
    }
  };

  const stopRecording = () => {
    if (cameraRef.current) {
      cameraRef.current.stopRecording();
      setState((prev) => ({ ...prev, isRecording: false }));
    }
  };

  const clearMedia = () => {
    setState((prev) => ({
      ...prev,
      capturedPhotoUri: null,
      recordedVideoUri: null,
    }));
  };

  if (state.hasPermission === null) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>{title}</Text>
        <View style={styles.permissionContainer}>
          <Text style={styles.permissionText}>Requesting camera permission...</Text>
        </View>
      </View>
    );
  }

  if (state.hasPermission === false) {
    return (
      <ScrollView style={styles.container}>
        <Text style={styles.title}>{title}</Text>
        <View style={styles.permissionContainer}>
          <Text style={styles.permissionText}>
            Camera permission is required to use this feature.
          </Text>
          <TouchableOpacity onPress={handleRequestPermission} style={[styles.button, styles.buttonPrimary]}>
            <Text style={styles.buttonText}>Grant Permission</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{title}</Text>

      <View style={styles.cameraContainer}>
        <CameraView
          ref={cameraRef}
          style={styles.camera}
          facing={state.type}
        >
          <View style={styles.controlsContainer}>
            <TouchableOpacity onPress={toggleCameraType} style={[styles.button, styles.buttonSecondary]}>
              <Text style={styles.buttonText}>
                {state.type === 'back' ? 'Front' : 'Back'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={takePicture} style={[styles.button, styles.buttonPrimary]}>
              <Text style={styles.buttonText}>📷 Photo</Text>
            </TouchableOpacity>

            {!state.isRecording ? (
              <TouchableOpacity onPress={startRecording} style={[styles.button, styles.buttonDanger]}>
                <Text style={styles.buttonText}>🎥 Record</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity onPress={stopRecording} style={[styles.button, styles.buttonDanger]}>
                <Text style={styles.buttonText}>⏹ Stop</Text>
              </TouchableOpacity>
            )}
          </View>
        </CameraView>
      </View>

      {state.capturedPhotoUri && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Captured Photo</Text>
          <View style={styles.previewContainer}>
            <Image source={{ uri: state.capturedPhotoUri }} style={styles.previewImage} />
          </View>
          <TouchableOpacity onPress={clearMedia} style={[styles.button, styles.buttonSecondary, { marginTop: 8 }]}>
            <Text style={styles.buttonText}>Clear Photo</Text>
          </TouchableOpacity>
        </View>
      )}

      {state.recordedVideoUri && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recorded Video</Text>
          <View style={styles.previewContainer}>
            <Video
              source={{ uri: state.recordedVideoUri }}
              style={styles.previewVideo}
              useNativeControls
              resizeMode={ResizeMode.CONTAIN}
            />
          </View>
          <TouchableOpacity onPress={clearMedia} style={[styles.button, styles.buttonSecondary, { marginTop: 8 }]}>
            <Text style={styles.buttonText}>Clear Video</Text>
          </TouchableOpacity>
        </View>
      )}

      {state.error && (
        <View style={styles.section}>
          <Text style={[styles.permissionText, { marginBottom: 0 }]}>Error: {state.error}</Text>
        </View>
      )}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Features Demonstrated</Text>
        <View style={styles.featuresList}>
          <Text style={styles.featureItem}>✓ Camera permission handling</Text>
          <Text style={styles.featureItem}>✓ Front/Back camera switching</Text>
          <Text style={styles.featureItem}>✓ Photo capture</Text>
          <Text style={styles.featureItem}>✓ Video recording (max 10s)</Text>
          <Text style={styles.featureItem}>✓ Media preview</Text>
          <Text style={styles.featureItem}>✓ Error handling</Text>
        </View>
      </View>
    </ScrollView>
  );
};

