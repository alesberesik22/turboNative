import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  ActivityIndicator,
  Switch,
  FlatList,
  Alert,
} from 'react-native';
import type { FC } from 'react';
import { styles } from './CoreComponentsExample.styles';

export interface CoreComponentsExampleProps {
  /**
   * Title for the core components example
   */
  title?: string;
}

interface ListItem {
  id: string;
  title: string;
}

export const CoreComponentsExample: FC<CoreComponentsExampleProps> = ({ 
  title = 'Core Components Example' 
}) => {
  const [text, setText] = useState('');
  const [isEnabled, setIsEnabled] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [listItems] = useState<ListItem[]>([
    { id: '1', title: 'Item 1' },
    { id: '2', title: 'Item 2' },
    { id: '3', title: 'Item 3' },
    { id: '4', title: 'Item 4' },
    { id: '5', title: 'Item 5' },
  ]);

  const handleButtonPress = () => {
    Alert.alert('Button Pressed', `You entered: ${text || 'nothing'}`);
  };

  const handleLoad = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      Alert.alert('Loaded', 'Data loaded successfully!');
    }, 2000);
  };

  const renderListItem = ({ item }: { item: ListItem }) => (
    <View style={styles.listItem}>
      <Text style={styles.listItemText}>{item.title}</Text>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{title}</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Text Input</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter some text..."
          value={text}
          onChangeText={setText}
        />
        <Text style={styles.inputLabel}>You typed: {text || '(empty)'}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Buttons</Text>
        <TouchableOpacity style={styles.button} onPress={handleButtonPress}>
          <Text style={styles.buttonText}>Press Me</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.button, styles.buttonSecondary]} 
          onPress={handleLoad}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Load Data</Text>
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Switch</Text>
        <View style={styles.switchContainer}>
          <Text style={styles.switchLabel}>
            Toggle: {isEnabled ? 'ON' : 'OFF'}
          </Text>
          <Switch
            trackColor={{ false: '#767577', true: '#81b0ff' }}
            thumbColor={isEnabled ? '#007AFF' : '#f4f3f4'}
            ios_backgroundColor="#3e3e3e"
            onValueChange={setIsEnabled}
            value={isEnabled}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Activity Indicator</Text>
        <View style={styles.indicatorContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.indicatorText}>Loading...</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>FlatList</Text>
        <FlatList
          data={listItems}
          renderItem={renderListItem}
          keyExtractor={item => item.id}
          scrollEnabled={false}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Image</Text>
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: 'https://via.placeholder.com/200x100' }}
            style={styles.image}
            resizeMode="cover"
          />
          <Text style={styles.imageLabel}>Placeholder Image</Text>
        </View>
      </View>
    </ScrollView>
  );
};

