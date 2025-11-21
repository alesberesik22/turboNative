import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator, Alert } from 'react-native';
import * as BackgroundTask from 'expo-background-task';
import * as TaskManager from 'expo-task-manager';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { FC } from 'react';
import { styles } from './BackgroundProcessExample.styles';
import type { BackgroundProcessExampleProps, BackgroundTaskState } from './BackgroundProcessExample.types';

const BACKGROUND_TASK_IDENTIFIER = 'background-task';
const LOCATION_TASK_NAME = 'background-location-task';
const LAST_EXECUTION_KEY = 'background-task-last-execution';
const EXECUTION_COUNT_KEY = 'background-task-execution-count';

// Define the background task - this must be in the global scope
TaskManager.defineTask(BACKGROUND_TASK_IDENTIFIER, async () => {
  try {
    const now = Date.now();
    const timestamp = new Date(now).toISOString();
    
    
    // Example: Get current location
    try {
      const { status } = await Location.getForegroundPermissionsAsync();
      if (status === 'granted') {
        const location = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });
        console.log('Background location:', {
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        });
      }
    } catch (locationError) {
      console.error('Error getting current location:', locationError);
    }
    
    // Save execution time and increment count
    await AsyncStorage.setItem(LAST_EXECUTION_KEY, timestamp);
    const currentCount = await AsyncStorage.getItem(EXECUTION_COUNT_KEY);
    const newCount = (parseInt(currentCount || '0', 10) + 1).toString();
    await AsyncStorage.setItem(EXECUTION_COUNT_KEY, newCount);
    
    return BackgroundTask.BackgroundTaskResult.Success;
  } catch (error) {
    console.error('Background task error:', error);
    return BackgroundTask.BackgroundTaskResult.Failed;
  }
});

// Define location tracking task (separate from background task)
TaskManager.defineTask(LOCATION_TASK_NAME, async ({ data, error }) => {
  if (error) {
    console.error('Background location task error:', error);
    return;
  }
  if (data) {
    const { locations } = data as any;
    console.log('Background location update:', locations);
  }
});

export const BackgroundProcessExample: FC<BackgroundProcessExampleProps> = ({
  title = 'Background Process Example',
}) => {
  const [taskState, setTaskState] = useState<BackgroundTaskState>({
    isRegistered: false,
    status: null,
    lastExecutionTime: null,
    executionCount: 0,
    isLoading: true,
    error: null,
  });
  const [isLocationTracking, setIsLocationTracking] = useState(false);
  const [currentLocation, setCurrentLocation] = useState<Location.LocationObject | null>(null);

  useEffect(() => {
    loadInitialState();
    return () => {
      // Cleanup on unmount
      if (isLocationTracking) {
        Location.stopLocationUpdatesAsync(LOCATION_TASK_NAME).catch(console.error);
      }
    };
  }, []);

  const loadInitialState = async () => {
    try {
      // Check background task status
      const status = await BackgroundTask.getStatusAsync();
      const isRegistered = await TaskManager.isTaskRegisteredAsync(BACKGROUND_TASK_IDENTIFIER);
      const lastExecution = await AsyncStorage.getItem(LAST_EXECUTION_KEY);
      const executionCount = parseInt(await AsyncStorage.getItem(EXECUTION_COUNT_KEY) || '0', 10);

      setTaskState({
        isRegistered,
        status: status === BackgroundTask.BackgroundTaskStatus.Available ? 'available' : 'restricted',
        lastExecutionTime: lastExecution,
        executionCount,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      setTaskState((prev) => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Failed to load state',
        isLoading: false,
      }));
    }
  };

  const registerBackgroundTask = async () => {
    try {
      setTaskState((prev) => ({ ...prev, isLoading: true, error: null }));
      
      await BackgroundTask.registerTaskAsync(BACKGROUND_TASK_IDENTIFIER, {
        minimumInterval: 15, // Minimum 15 minutes
      });
      
      await loadInitialState();
      Alert.alert('Success', 'Background task registered successfully!');
    } catch (error) {
      setTaskState((prev) => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Failed to register background task',
        isLoading: false,
      }));
      Alert.alert('Error', 'Failed to register background task');
    }
  };

  const unregisterBackgroundTask = async () => {
    try {
      setTaskState((prev) => ({ ...prev, isLoading: true, error: null }));
      
      await BackgroundTask.unregisterTaskAsync(BACKGROUND_TASK_IDENTIFIER);
      
      await loadInitialState();
      Alert.alert('Success', 'Background task unregistered successfully!');
    } catch (error) {
      setTaskState((prev) => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Failed to unregister background task',
        isLoading: false,
      }));
      Alert.alert('Error', 'Failed to unregister background task');
    }
  };

  const triggerTaskForTesting = async () => {
    try {
      setTaskState((prev) => ({ ...prev, isLoading: true, error: null }));
      await BackgroundTask.triggerTaskWorkerForTestingAsync();
      // Wait a bit for the task to complete
      setTimeout(() => {
        loadInitialState();
      }, 1000);
      Alert.alert('Success', 'Background task triggered for testing!');
    } catch (error) {
      setTaskState((prev) => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Failed to trigger task',
        isLoading: false,
      }));
      Alert.alert('Error', 'Failed to trigger background task. Make sure you are in debug mode.');
    }
  };

  const startLocationTracking = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Permission to access location was denied');
        return;
      }

      const { status: backgroundStatus } = await Location.requestBackgroundPermissionsAsync();
      if (backgroundStatus !== 'granted') {
        Alert.alert('Permission Denied', 'Permission to access background location was denied');
        return;
      }

      await Location.startLocationUpdatesAsync(LOCATION_TASK_NAME, {
        accuracy: Location.Accuracy.Balanced,
        timeInterval: 5000,
        distanceInterval: 10,
        foregroundService: {
          notificationTitle: 'Location Tracking',
          notificationBody: 'Tracking your location in the background',
        },
      });

      setIsLocationTracking(true);
    } catch (error) {
      console.error('Error starting background location:', error);
      Alert.alert('Error', 'Failed to start background location tracking');
    }
  };

  const stopLocationTracking = async () => {
    try {
      await Location.stopLocationUpdatesAsync(LOCATION_TASK_NAME);
      setIsLocationTracking(false);
    } catch (error) {
      console.error('Error stopping background location:', error);
    }
  };

  const getCurrentLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Permission to access location was denied');
        return;
      }

      const location = await Location.getCurrentPositionAsync({});
      setCurrentLocation(location);
    } catch (error) {
      console.error('Error getting current location:', error);
      Alert.alert('Error', 'Failed to get current location');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{title}</Text>

      {/* Background Task Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Background Task (expo-background-task)</Text>
        
        <View style={styles.statusContainer}>
          <Text style={styles.statusLabel}>Status:</Text>
          <Text style={[styles.statusValue, taskState.status === 'available' && styles.statusAvailable]}>
            {taskState.status === 'available' ? '✓ Available' : taskState.status === 'restricted' ? '✗ Restricted' : 'Loading...'}
          </Text>
        </View>

        <View style={styles.statusContainer}>
          <Text style={styles.statusLabel}>Registered:</Text>
          <Text style={styles.statusValue}>
            {taskState.isRegistered ? 'Yes' : 'No'}
          </Text>
        </View>

        {taskState.lastExecutionTime && (
          <View style={styles.statusContainer}>
            <Text style={styles.statusLabel}>Last Execution:</Text>
            <Text style={styles.statusValue}>
              {new Date(taskState.lastExecutionTime).toLocaleString()}
            </Text>
          </View>
        )}

        <View style={styles.statusContainer}>
          <Text style={styles.statusLabel}>Execution Count:</Text>
          <Text style={styles.statusValue}>{taskState.executionCount}</Text>
        </View>

        {taskState.isLoading ? (
          <ActivityIndicator size="small" color="#007AFF" style={{ marginTop: 12 }} />
        ) : (
          <>
            <TouchableOpacity
              style={[
                styles.button,
                taskState.isRegistered && styles.buttonDisabled,
                taskState.status === 'restricted' && styles.buttonDisabled,
              ]}
              onPress={registerBackgroundTask}
              disabled={taskState.isRegistered || taskState.status === 'restricted'}
            >
              <Text style={styles.buttonText}>Register Background Task</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, !taskState.isRegistered && styles.buttonDisabled]}
              onPress={unregisterBackgroundTask}
              disabled={!taskState.isRegistered}
            >
              <Text style={styles.buttonText}>Unregister Background Task</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.buttonSecondary]}
              onPress={triggerTaskForTesting}
            >
              <Text style={styles.buttonText}>Trigger Task (Testing)</Text>
            </TouchableOpacity>
          </>
        )}

        {taskState.error && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>Error: {taskState.error}</Text>
          </View>
        )}
      </View>

      {/* Location Tracking Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Background Location Tracking</Text>
        <Text style={styles.status}>
          Status: {isLocationTracking ? 'Tracking' : 'Stopped'}
        </Text>

        <TouchableOpacity
          style={[styles.button, isLocationTracking && styles.buttonDisabled]}
          onPress={startLocationTracking}
          disabled={isLocationTracking}
        >
          <Text style={styles.buttonText}>Start Location Tracking</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, !isLocationTracking && styles.buttonDisabled]}
          onPress={stopLocationTracking}
          disabled={!isLocationTracking}
        >
          <Text style={styles.buttonText}>Stop Location Tracking</Text>
        </TouchableOpacity>
      </View>

      {/* Current Location Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Current Location</Text>
        <TouchableOpacity style={styles.button} onPress={getCurrentLocation}>
          <Text style={styles.buttonText}>Get Current Location</Text>
        </TouchableOpacity>

        {currentLocation && (
          <View style={styles.locationInfo}>
            <Text style={styles.locationText}>
              Latitude: {currentLocation.coords.latitude.toFixed(6)}
            </Text>
            <Text style={styles.locationText}>
              Longitude: {currentLocation.coords.longitude.toFixed(6)}
            </Text>
            <Text style={styles.locationText}>
              Accuracy: {currentLocation.coords.accuracy?.toFixed(2)}m
            </Text>
          </View>
        )}
      </View>

      {/* Features Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Features Demonstrated</Text>
        <Text style={styles.featureItem}>✓ expo-background-task API</Text>
        <Text style={styles.featureItem}>✓ Task registration/unregistration</Text>
        <Text style={styles.featureItem}>✓ Task status checking</Text>
        <Text style={styles.featureItem}>✓ Testing with triggerTaskWorkerForTestingAsync</Text>
        <Text style={styles.featureItem}>✓ Background location tracking</Text>
        <Text style={styles.featureItem}>✓ AsyncStorage for persistence</Text>
        <Text style={styles.featureItem}>✓ Task execution tracking</Text>
      </View>
    </ScrollView>
  );
};
