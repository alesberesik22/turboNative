import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator, Platform } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE, Region } from 'react-native-maps';
import type { FC } from 'react';
import * as Location from 'expo-location';
import { styles } from './MapsExample.styles';
import type { MapsExampleProps, Location as LocationType, MapsState } from './MapsExample.types';

export const MapsExample: FC<MapsExampleProps> = ({
  title = 'Maps & Location Visualization',
}) => {
  const mapRef = useRef<MapView>(null);
  const [state, setState] = useState<MapsState>({
    hasPermission: null,
    currentLocation: null,
    isTracking: false,
    error: null,
    isLoading: false,
  });

  useEffect(() => {
    requestLocationPermission();
  }, []);

  const requestLocationPermission = async () => {
    try {
      setState((prev) => ({ ...prev, isLoading: true }));
      const { status } = await Location.requestForegroundPermissionsAsync();
      
      if (status !== 'granted') {
        setState((prev) => ({
          ...prev,
          hasPermission: false,
          error: 'Location permission denied',
          isLoading: false,
        }));
        return;
      }

      setState((prev) => ({ ...prev, hasPermission: true, isLoading: false }));
      await getCurrentLocation();
    } catch (error) {
      setState((prev) => ({
        ...prev,
        hasPermission: false,
        error: error instanceof Error ? error.message : 'Failed to request permission',
        isLoading: false,
      }));
    }
  };

  const getCurrentLocation = async () => {
    try {
      setState((prev) => ({ ...prev, isLoading: true, error: null }));
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      const currentLocation: LocationType = {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        accuracy: location.coords.accuracy,
        altitude: location.coords.altitude,
        heading: location.coords.heading,
        speed: location.coords.speed,
      };

      setState((prev) => ({
        ...prev,
        currentLocation,
        isLoading: false,
      }));

      // Animate map to current location
      if (mapRef.current && currentLocation) {
        mapRef.current.animateToRegion(
          {
            latitude: currentLocation.latitude,
            longitude: currentLocation.longitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          },
          1000
        );
      }
    } catch (error) {
      setState((prev) => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Failed to get location',
        isLoading: false,
      }));
    }
  };

  const startTracking = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setState((prev) => ({ ...prev, error: 'Location permission denied' }));
        return;
      }

      setState((prev) => ({ ...prev, isTracking: true, error: null }));

      await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          timeInterval: 1000,
          distanceInterval: 1,
        },
        (location) => {
          const currentLocation: LocationType = {
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
            accuracy: location.coords.accuracy,
            altitude: location.coords.altitude,
            heading: location.coords.heading,
            speed: location.coords.speed,
          };

          setState((prev) => ({ ...prev, currentLocation }));

          if (mapRef.current) {
            mapRef.current.animateToRegion(
              {
                latitude: currentLocation.latitude,
                longitude: currentLocation.longitude,
                latitudeDelta: 0.01,
                longitudeDelta: 0.01,
              },
              500
            );
          }
        }
      );
    } catch (error) {
      setState((prev) => ({
        ...prev,
        isTracking: false,
        error: error instanceof Error ? error.message : 'Failed to start tracking',
      }));
    }
  };

  const stopTracking = () => {
    setState((prev) => ({ ...prev, isTracking: false }));
  };

  const initialRegion: Region = state.currentLocation
    ? {
        latitude: state.currentLocation.latitude,
        longitude: state.currentLocation.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }
    : {
        latitude: 37.78825,
        longitude: -122.4324,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
      };

  if (state.hasPermission === null || state.isLoading) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>{title}</Text>
        <View style={styles.permissionContainer}>
          <ActivityIndicator size="small" color="#007AFF" />
          <Text style={[styles.permissionText, { marginTop: 12 }]}>
            Requesting location permission...
          </Text>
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
            Location permission is required to use this feature.
          </Text>
          <TouchableOpacity
            onPress={requestLocationPermission}
            style={[styles.button, styles.buttonPrimary]}
          >
            <Text style={styles.buttonText}>Grant Permission</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{title}</Text>

      <View style={styles.mapContainer}>
        <MapView
          ref={mapRef}
          style={styles.map}
          provider={Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined}
          initialRegion={initialRegion}
          showsUserLocation={true}
          showsMyLocationButton={true}
          followsUserLocation={state.isTracking}
        >
          {state.currentLocation && (
            <Marker
              coordinate={{
                latitude: state.currentLocation.latitude,
                longitude: state.currentLocation.longitude,
              }}
              title="Your Location"
              description={`Accuracy: ${state.currentLocation.accuracy?.toFixed(0)}m`}
            />
          )}
        </MapView>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Actions</Text>
        <TouchableOpacity
          onPress={getCurrentLocation}
          style={[styles.button, styles.buttonPrimary]}
          disabled={state.isLoading}
        >
          {state.isLoading ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <Text style={styles.buttonText}>📍 Get Current Location</Text>
          )}
        </TouchableOpacity>

        {!state.isTracking ? (
          <TouchableOpacity
            onPress={startTracking}
            style={[styles.button, styles.buttonSecondary]}
          >
            <Text style={styles.buttonText}>▶️ Start Tracking</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            onPress={stopTracking}
            style={[styles.button, styles.buttonDanger]}
          >
            <Text style={styles.buttonText}>⏹️ Stop Tracking</Text>
          </TouchableOpacity>
        )}
      </View>

      {state.currentLocation && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Location Information</Text>
          <View style={styles.locationInfo}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Latitude:</Text>
              <Text style={styles.infoValue}>
                {state.currentLocation.latitude.toFixed(6)}
              </Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Longitude:</Text>
              <Text style={styles.infoValue}>
                {state.currentLocation.longitude.toFixed(6)}
              </Text>
            </View>
            {state.currentLocation.accuracy && (
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Accuracy:</Text>
                <Text style={styles.infoValue}>
                  {state.currentLocation.accuracy.toFixed(0)}m
                </Text>
              </View>
            )}
            {state.currentLocation.speed !== null && state.currentLocation.speed !== undefined && (
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Speed:</Text>
                <Text style={styles.infoValue}>
                  {(state.currentLocation.speed * 3.6).toFixed(1)} km/h
                </Text>
              </View>
            )}
          </View>
        </View>
      )}

      {state.error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Error: {state.error}</Text>
        </View>
      )}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Features Demonstrated</Text>
        <View style={styles.featuresList}>
          <Text style={styles.featureItem}>✓ Location permission handling</Text>
          <Text style={styles.featureItem}>✓ Current location retrieval</Text>
          <Text style={styles.featureItem}>✓ Real-time location tracking</Text>
          <Text style={styles.featureItem}>✓ Interactive map with markers</Text>
          <Text style={styles.featureItem}>✓ Location accuracy display</Text>
          <Text style={styles.featureItem}>✓ Speed and heading information</Text>
        </View>
      </View>
    </ScrollView>
  );
};

