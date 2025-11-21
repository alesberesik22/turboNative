import { StyleSheet, Platform } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  section: {
    marginBottom: 25,
    padding: 15,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
    color: '#333',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  infoLabel: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 16,
    color: '#333',
    fontWeight: '600',
  },
  colorBox: {
    padding: 20,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center',
  },
  colorBoxText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  colorLabel: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  componentDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
    lineHeight: 20,
  },
  platformBox: {
    padding: 20,
    borderRadius: Platform.select({
      ios: 12,
      android: 4,
      default: 8,
    }),
    backgroundColor: Platform.select({
      ios: '#E3F2FD',
      android: '#E8F5E9',
      default: '#FFF3E0',
    }),
    borderWidth: Platform.select({
      ios: 2,
      android: 1,
      default: 1,
    }),
    borderColor: Platform.select({
      ios: '#2196F3',
      android: '#4CAF50',
      default: '#FF9800',
    }),
  },
  platformText: {
    fontSize: 16,
    color: Platform.select({
      ios: '#1976D2',
      android: '#2E7D32',
      default: '#E65100',
    }),
    fontWeight: Platform.select({
      ios: '600',
      android: '500',
      default: '500',
    }),
  },
});

