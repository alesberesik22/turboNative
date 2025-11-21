import React, { useState } from 'react';
import { View, ScrollView } from 'react-native';
import {
  Text,
  Button,
  Card,
  TextInput,
  Switch,
  Chip,
  FAB,
  ProgressBar,
  SegmentedButtons,
  RadioButton,
  Checkbox,
  Snackbar,
  Provider as PaperProvider,
} from 'react-native-paper';
import type { FC } from 'react';
import { styles } from './ReactNativePaperExample.styles';

export interface ReactNativePaperExampleProps {
  /**
   * Title for the React Native Paper example
   */
  title?: string;
}

export const ReactNativePaperExample: FC<ReactNativePaperExampleProps> = ({ 
  title = 'React Native Paper Example' 
}) => {
  const [text, setText] = useState('');
  const [switchValue, setSwitchValue] = useState(false);
  const [selectedChip, setSelectedChip] = useState<string | null>(null);
  const [selectedSegment, setSelectedSegment] = useState('first');
  const [checked, setChecked] = useState(false);
  const [radioValue, setRadioValue] = useState('first');
  const [snackbarVisible, setSnackbarVisible] = useState(false);

  const chips = ['React', 'Native', 'Paper', 'UI'];

  return (
    <PaperProvider>
      <View style={styles.wrapper}>
        <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
          <Text variant="headlineMedium" style={styles.title}>
            {title}
          </Text>

          <Card style={styles.card}>
            <Card.Content>
              <Text variant="titleLarge">Card Component</Text>
              <Text variant="bodyMedium" style={styles.cardText}>
                This is a card component from React Native Paper
              </Text>
            </Card.Content>
            <Card.Actions>
              <Button onPress={() => setSnackbarVisible(prev => !prev)}>Action</Button>
            </Card.Actions>
          </Card>

          <Card style={styles.card}>
            <Card.Content>
              <Text variant="titleLarge">Text Input</Text>
              <TextInput
                label="Enter text"
                value={text}
                onChangeText={setText}
                mode="outlined"
                style={styles.input}
              />
              <Text variant="bodySmall" style={styles.inputLabel}>
                You typed: {text || '(empty)'}
              </Text>
            </Card.Content>
          </Card>

          <Card style={styles.card}>
            <Card.Content>
              <Text variant="titleLarge">Buttons</Text>
              <Button
                mode="contained"
                onPress={() => setSnackbarVisible(prev => !prev)}
                style={styles.button}
              >
                Contained Button
              </Button>
              <Button
                mode="outlined"
                onPress={() => setSnackbarVisible(true)}
                style={styles.button}
              >
                Outlined Button
              </Button>
              <Button
                mode="text"
                onPress={() => setSnackbarVisible(true)}
                style={styles.button}
              >
                Text Button
              </Button>
            </Card.Content>
          </Card>

          <Card style={styles.card}>
            <Card.Content>
              <Text variant="titleLarge">Switch</Text>
              <View style={styles.switchContainer}>
                <Text variant="bodyLarge">Toggle Switch</Text>
                <Switch
                  value={switchValue}
                  onValueChange={setSwitchValue}
                />
              </View>
            </Card.Content>
          </Card>

          <Card style={styles.card}>
            <Card.Content>
              <Text variant="titleLarge">Chips</Text>
              <View style={styles.chipContainer}>
                {chips.map((chip) => (
                  <Chip
                    key={chip}
                    selected={selectedChip === chip}
                    onPress={() => setSelectedChip(selectedChip === chip ? null : chip)}
                    style={styles.chip}
                  >
                    {chip}
                  </Chip>
                ))}
              </View>
            </Card.Content>
          </Card>

          <Card style={styles.card}>
            <Card.Content>
              <Text variant="titleLarge">Segmented Buttons</Text>
              <SegmentedButtons
                value={selectedSegment}
                onValueChange={setSelectedSegment}
                buttons={[
                  { value: 'first', label: 'First' },
                  { value: 'second', label: 'Second' },
                  { value: 'third', label: 'Third' },
                ]}
              />
            </Card.Content>
          </Card>

          <Card style={styles.card}>
            <Card.Content>
              <Text variant="titleLarge">Checkbox</Text>
              <View style={styles.checkboxContainer}>
                <Checkbox
                  status={checked ? 'checked' : 'unchecked'}
                  onPress={() => setChecked(!checked)}
                />
                <Text variant="bodyLarge" style={styles.checkboxLabel}>
                  Check this box
                </Text>
              </View>
            </Card.Content>
          </Card>

          <Card style={styles.card}>
            <Card.Content>
              <Text variant="titleLarge">Radio Buttons</Text>
              <RadioButton.Group
                onValueChange={setRadioValue}
                value={radioValue}
              >
                <View style={styles.radioContainer}>
                  <RadioButton value="first" />
                  <Text variant="bodyLarge">First option</Text>
                </View>
                <View style={styles.radioContainer}>
                  <RadioButton value="second" />
                  <Text variant="bodyLarge">Second option</Text>
                </View>
                <View style={styles.radioContainer}>
                  <RadioButton value="third" />
                  <Text variant="bodyLarge">Third option</Text>
                </View>
              </RadioButton.Group>
            </Card.Content>
          </Card>

          <Card style={styles.card}>
            <Card.Content>
              <Text variant="titleLarge">Progress Bar</Text>
              <ProgressBar progress={0.6} color="#6200ee" style={styles.progressBar} />
            </Card.Content>
          </Card>

          <FAB
            icon="plus"
            style={styles.fab}
            onPress={() => setSnackbarVisible(true)}
          />
        </ScrollView>

        <Snackbar
          visible={snackbarVisible}
          onDismiss={() => setSnackbarVisible(false)}
          duration={2000}
        >
          Action completed!
        </Snackbar>
      </View>
    </PaperProvider>
  );
};

