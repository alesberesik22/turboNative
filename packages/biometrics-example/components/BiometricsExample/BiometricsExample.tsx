import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, ScrollView } from 'react-native';
import type { FC } from 'react';
import * as LocalAuthentication from 'expo-local-authentication';
import { styles } from './BiometricsExample.styles';
import type { BiometricsExampleProps, BiometricState } from './BiometricsExample.types';

export const BiometricsExample: FC<BiometricsExampleProps> = ({
  title = 'Biometrics & Security Example',
}) => {
  const [state, setState] = useState<BiometricState>({
    isAvailable: false,
    supportedTypes: [],
    isAuthenticated: false,
    error: null,
    isLoading: true,
  });

  useEffect(() => {
    checkBiometrics();
  }, []);

  const checkBiometrics = async () => {
    try {
      const compatible = await LocalAuthentication.hasHardwareAsync();
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();
      const supportedTypes = await LocalAuthentication.supportedAuthenticationTypesAsync();

      const typeNames = supportedTypes.map((type) => {
        switch (type) {
          case LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION:
            return 'Face ID';
          case LocalAuthentication.AuthenticationType.FINGERPRINT:
            return 'Touch ID / Fingerprint';
          case LocalAuthentication.AuthenticationType.IRIS:
            return 'Iris';
          default:
            return 'Unknown';
        }
      });

      setState({
        isAvailable: compatible && isEnrolled,
        supportedTypes: typeNames,
        isAuthenticated: false,
        error: null,
        isLoading: false,
      });
    } catch (error) {
      setState((prev) => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Failed to check biometrics',
        isLoading: false,
      }));
    }
  };

  const authenticate = async () => {
    try {
      setState((prev) => ({ ...prev, isLoading: true, error: null }));

      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Authenticate to continue',
        cancelLabel: 'Cancel',
        disableDeviceFallback: false,
        fallbackLabel: 'Use Passcode',
      });

      if (result.success) {
        setState((prev) => ({
          ...prev,
          isAuthenticated: true,
          isLoading: false,
          error: null,
        }));
      } else {
        setState((prev) => ({
          ...prev,
          isAuthenticated: false,
          isLoading: false,
          error: result.error === 'user_cancel' ? 'Authentication cancelled' : 'Authentication failed',
        }));
      }
    } catch (error) {
      setState((prev) => ({
        ...prev,
        isAuthenticated: false,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Authentication error',
      }));
    }
  };

  const reset = () => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: false,
      error: null,
    }));
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{title}</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Biometric Status</Text>
        <View
          style={[
            styles.statusContainer,
            state.isAvailable ? styles.statusContainerAvailable : styles.statusContainerUnavailable,
          ]}
        >
          {state.isLoading ? (
            <ActivityIndicator size="small" color="#007AFF" />
          ) : (
            <>
              <Text
                style={[
                  styles.statusText,
                  state.isAvailable ? styles.statusTextAvailable : styles.statusTextUnavailable,
                ]}
              >
                {state.isAvailable ? '✓ Biometrics Available' : '✗ Biometrics Not Available'}
              </Text>
              {state.supportedTypes.length > 0 && (
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Supported Types:</Text>
                  <Text style={styles.infoValue}>{state.supportedTypes.join(', ')}</Text>
                </View>
              )}
            </>
          )}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Authentication</Text>
        <TouchableOpacity
          onPress={authenticate}
          style={[
            styles.button,
            state.isAvailable ? styles.buttonPrimary : styles.buttonDisabled,
          ]}
          disabled={!state.isAvailable || state.isLoading}
        >
          {state.isLoading ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Authenticate with Biometrics</Text>
          )}
        </TouchableOpacity>

        {state.isAuthenticated && (
          <View style={styles.successContainer}>
            <Text style={styles.successText}>✓ Authentication Successful!</Text>
            <TouchableOpacity onPress={reset} style={[styles.button, styles.buttonSuccess, { marginTop: 12 }]}>
              <Text style={styles.buttonText}>Reset</Text>
            </TouchableOpacity>
          </View>
        )}

        {state.error && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>Error: {state.error}</Text>
          </View>
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Features Demonstrated</Text>
        <View style={styles.featuresList}>
          <Text style={styles.featureItem}>✓ Hardware availability check</Text>
          <Text style={styles.featureItem}>✓ Enrollment status check</Text>
          <Text style={styles.featureItem}>✓ Supported authentication types</Text>
          <Text style={styles.featureItem}>✓ Face ID / Touch ID authentication</Text>
          <Text style={styles.featureItem}>✓ Error handling</Text>
          <Text style={styles.featureItem}>✓ Fallback to passcode</Text>
        </View>
      </View>
    </ScrollView>
  );
};

