import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { styles } from './PlatformSpecificButton.styles';

export const PlatformSpecificButton: React.FC = () => {
  return (
    <TouchableOpacity style={styles.button}>
      <Text style={styles.buttonText}>
        Platform-Specific Button
      </Text>
    </TouchableOpacity>
  );
};

