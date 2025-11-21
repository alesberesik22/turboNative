import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import * as Camera from 'expo-camera';
import * as MediaLibrary from 'expo-media-library';
import * as Notifications from 'expo-notifications';
import * as Location from 'expo-location';
import type { FC } from 'react';
import { styles } from './PermissionsExample.styles';

export interface PermissionsExampleProps {
  /**
   * Title for the permissions example
   */
  title?: string;
}

interface PermissionStatus {
  camera: string;
  mediaLibrary: string;
  notifications: string;
  location: string;
}

export const PermissionsExample: FC<PermissionsExampleProps> = ({ 
  title = 'Permissions Example' 
}) => {
  const [permissions, setPermissions] = useState<PermissionStatus>({
    camera: 'undetermined',
    mediaLibrary: 'undetermined',
    notifications: 'undetermined',
    location: 'undetermined',
  });

  const requestCameraPermission = async () => {
    try {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setPermissions(prev => ({ ...prev, camera: status }));
    } catch (error) {
      console.error('Error requesting camera permission:', error);
    }
  };

  const requestMediaLibraryPermission = async () => {
    try {
      const { status } = await MediaLibrary.requestPermissionsAsync();
      setPermissions(prev => ({ ...prev, mediaLibrary: status }));
    } catch (error) {
      console.error('Error requesting media library permission:', error);
    }
  };

  const requestNotificationPermission = async () => {
    try {
      const { status } = await Notifications.requestPermissionsAsync();
      setPermissions(prev => ({ ...prev, notifications: status }));
    } catch (error) {
      console.error('Error requesting notification permission:', error);
    }
  };

  const requestLocationPermission = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      setPermissions(prev => ({ ...prev, location: status }));
    } catch (error) {
      console.error('Error requesting location permission:', error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'granted':
        return '#4CAF50';
      case 'denied':
        return '#F44336';
      default:
        return '#FF9800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'granted':
        return 'Granted';
      case 'denied':
        return 'Denied';
      default:
        return 'Not Requested';
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      
      <View style={styles.section}>
        <View style={styles.permissionRow}>
          <View style={styles.permissionInfo}>
            <Text style={styles.permissionName}>Camera</Text>
            <View style={[styles.statusBadge, { backgroundColor: getStatusColor(permissions.camera) }]}>
              <Text style={styles.statusText}>{getStatusText(permissions.camera)}</Text>
            </View>
          </View>
          <TouchableOpacity
            style={styles.button}
            onPress={requestCameraPermission}
          >
            <Text style={styles.buttonText}>Request</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.permissionRow}>
          <View style={styles.permissionInfo}>
            <Text style={styles.permissionName}>Media Library</Text>
            <View style={[styles.statusBadge, { backgroundColor: getStatusColor(permissions.mediaLibrary) }]}>
              <Text style={styles.statusText}>{getStatusText(permissions.mediaLibrary)}</Text>
            </View>
          </View>
          <TouchableOpacity
            style={styles.button}
            onPress={requestMediaLibraryPermission}
          >
            <Text style={styles.buttonText}>Request</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.permissionRow}>
          <View style={styles.permissionInfo}>
            <Text style={styles.permissionName}>Notifications</Text>
            <View style={[styles.statusBadge, { backgroundColor: getStatusColor(permissions.notifications) }]}>
              <Text style={styles.statusText}>{getStatusText(permissions.notifications)}</Text>
            </View>
          </View>
          <TouchableOpacity
            style={styles.button}
            onPress={requestNotificationPermission}
          >
            <Text style={styles.buttonText}>Request</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.permissionRow}>
          <View style={styles.permissionInfo}>
            <Text style={styles.permissionName}>Location</Text>
            <View style={[styles.statusBadge, { backgroundColor: getStatusColor(permissions.location) }]}>
              <Text style={styles.statusText}>{getStatusText(permissions.location)}</Text>
            </View>
          </View>
          <TouchableOpacity
            style={styles.button}
            onPress={requestLocationPermission}
          >
            <Text style={styles.buttonText}>Request</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

