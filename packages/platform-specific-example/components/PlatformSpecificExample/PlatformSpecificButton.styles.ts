import { StyleSheet, Platform } from 'react-native';

export const styles = StyleSheet.create({
  button: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: Platform.select({
      ios: 8,
      android: 4,
      default: 6,
    }),
    backgroundColor: Platform.select({
      ios: '#007AFF',
      android: '#34C759',
      default: '#FF9500',
    }),
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: Platform.select({
      ios: '600',
      android: '500',
      default: '500',
    }),
  },
});

