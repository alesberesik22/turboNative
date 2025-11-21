import React, { useState, useCallback } from 'react';
import { View, Text, ActivityIndicator, ScrollView, RefreshControl, TouchableOpacity } from 'react-native';
import type { FC } from 'react';
import { styles } from './ApiIntegrationExample.styles';
import type { ApiIntegrationExampleProps, ApiResponse, ApiState } from './ApiIntegrationExample.types';

export const ApiIntegrationExample: FC<ApiIntegrationExampleProps> = ({
  apiUrl = 'https://jsonplaceholder.typicode.com/posts/1',
  title = 'API Integration Example',
}) => {
  const [state, setState] = useState<ApiState>({
    data: null,
    loading: false,
    error: null,
  });
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = useCallback(async (showLoading = true) => {
    if (showLoading) {
      setState(prev => ({ ...prev, loading: true, error: null }));
    }

    try {
      const response = await fetch(apiUrl);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: ApiResponse = await response.json();
      setState({
        data,
        loading: false,
        error: null,
      });
    } catch (error) {
      setState({
        data: null,
        loading: false,
        error: error instanceof Error ? error.message : 'An unknown error occurred',
      });
    }
  }, [apiUrl]);

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchData(false);
    setRefreshing(false);
  }, [fetchData]);

  const handleRetry = useCallback(() => {
    fetchData();
  }, [fetchData]);

  const getStatusIndicator = () => {
    if (state.loading) return styles.statusIndicatorLoading;
    if (state.error) return styles.statusIndicatorError;
    if (state.data) return styles.statusIndicatorSuccess;
    return styles.statusIndicatorLoading;
  };

  const getStatusText = () => {
    if (state.loading) return 'Loading...';
    if (state.error) return 'Error';
    if (state.data) return 'Success';
    return 'Ready';
  };

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
      }
    >
      <Text style={styles.title}>{title}</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Status</Text>
        <View style={styles.statusContainer}>
          <View style={[styles.statusIndicator, getStatusIndicator()]} />
          <Text style={styles.statusText}>{getStatusText()}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Actions</Text>
        <TouchableOpacity
          onPress={() => fetchData()}
          style={[styles.button, {
            padding: 12,
            backgroundColor: '#007AFF',
            borderRadius: 8,
            alignItems: 'center',
          }]}
          disabled={state.loading}
        >
          <Text style={{ color: '#fff', fontWeight: '600' }}>
            Fetch Data
          </Text>
        </TouchableOpacity>
        {state.error && (
          <TouchableOpacity
            onPress={handleRetry}
            style={[styles.button, {
              padding: 12,
              backgroundColor: '#FF9500',
              borderRadius: 8,
              alignItems: 'center',
            }]}
            disabled={state.loading}
          >
            <Text style={{ color: '#fff', fontWeight: '600' }}>
              Retry
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {state.loading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.loadingText}>Fetching data from API...</Text>
        </View>
      )}

      {state.error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorTitle}>Error</Text>
          <Text style={styles.errorText}>{state.error}</Text>
          <TouchableOpacity
            onPress={handleRetry}
            style={[styles.retryButton, {
              padding: 12,
              backgroundColor: '#FF9500',
              borderRadius: 8,
              alignItems: 'center',
            }]}
            disabled={state.loading}
          >
            <Text style={{ color: '#fff', fontWeight: '600' }}>
              Retry Request
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {state.data && (
        <View style={styles.dataContainer}>
          <Text style={styles.dataTitle}>{state.data.title}</Text>
          <Text style={styles.dataBody}>{state.data.body}</Text>
          <Text style={styles.dataMeta}>
            Post ID: {state.data.id} | User ID: {state.data.userId}
          </Text>
        </View>
      )}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Features Demonstrated</Text>
        <Text style={{ fontSize: 14, marginBottom: 4 }}>✓ REST API calls</Text>
        <Text style={{ fontSize: 14, marginBottom: 4 }}>✓ Loading states</Text>
        <Text style={{ fontSize: 14, marginBottom: 4 }}>✓ Error handling</Text>
        <Text style={{ fontSize: 14, marginBottom: 4 }}>✓ Retry mechanism</Text>
        <Text style={{ fontSize: 14, marginBottom: 4 }}>✓ Pull-to-refresh</Text>
        <Text style={{ fontSize: 14, marginBottom: 4 }}>✓ TypeScript types</Text>
      </View>
    </ScrollView>
  );
};

