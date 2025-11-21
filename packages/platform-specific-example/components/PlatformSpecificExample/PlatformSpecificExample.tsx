import React from 'react';
import { View, Text, Platform } from 'react-native';
import type { FC } from 'react';
import { styles } from './PlatformSpecificExample.styles';
import { PlatformSpecificButton } from './PlatformSpecificButton';

export interface PlatformSpecificExampleProps {
  /**
   * Title for the platform-specific example
   */
  title?: string;
}

export const PlatformSpecificExample: FC<PlatformSpecificExampleProps> = ({ 
  title = 'Platform-Specific Example' 
}) => {
  const platformName = Platform.OS === 'ios' ? 'iOS' : Platform.OS === 'android' ? 'Android' : 'Web';
  const platformVersion = Platform.Version;

  const getPlatformColor = () => {
    return Platform.select({
      ios: '#007AFF',
      android: '#34C759',
      default: '#FF9500',
    });
  };

  const getPlatformIcon = () => {
    return Platform.select({
      ios: '🍎',
      android: '🤖',
      default: '🌐',
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Platform Information</Text>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Platform:</Text>
          <Text style={styles.infoValue}>{platformName}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Version:</Text>
          <Text style={styles.infoValue}>{platformVersion}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Icon:</Text>
          <Text style={styles.infoValue}>{getPlatformIcon()}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Platform.select() Example</Text>
        <View style={[styles.colorBox, { backgroundColor: getPlatformColor() }]}>
          <Text style={styles.colorBoxText}>
            This color changes based on platform
          </Text>
        </View>
        <Text style={styles.colorLabel}>
          iOS: Blue, Android: Green, Web: Orange
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Platform-Specific Component</Text>
        <Text style={styles.componentDescription}>
          The button below uses file suffixes (.ios.tsx, .android.tsx) to render differently on each platform:
        </Text>
        <PlatformSpecificButton />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Platform-Specific Styles</Text>
        <View style={styles.platformBox}>
          <Text style={styles.platformText}>
            This box has different styles on iOS and Android
          </Text>
        </View>
      </View>
    </View>
  );
};

