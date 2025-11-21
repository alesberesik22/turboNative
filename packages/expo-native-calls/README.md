# @repo/expo-battery

Expo native module for getting battery information on iOS, Android, and Web.

## Installation

```bash
pnpm add @repo/expo-battery
```

## Usage

### Using the Hook

```tsx
import { useBattery } from '@repo/expo-battery';

function MyComponent() {
  const { batteryInfo, isLoading, error } = useBattery();

  if (isLoading) return <Text>Loading...</Text>;
  if (error) return <Text>Error: {error.message}</Text>;

  return (
    <View>
      <Text>Battery: {Math.round(batteryInfo.batteryLevel * 100)}%</Text>
      <Text>State: {batteryInfo.batteryState}</Text>
      <Text>Charging: {batteryInfo.isCharging ? 'Yes' : 'No'}</Text>
      {batteryInfo.lowPowerMode && <Text>Low Power Mode: Enabled</Text>}
    </View>
  );
}
```

### Using the Module Directly

```tsx
import {
  getBatteryInfoAsync,
  getBatteryLevelAsync,
  getBatteryStateAsync,
  isChargingAsync,
  isLowPowerModeEnabledAsync,
  addBatteryLevelListener,
} from '@repo/expo-battery';

// Get battery info
const info = await getBatteryInfoAsync();
console.log('Battery level:', info.batteryLevel);
console.log('Battery state:', info.batteryState);

// Get specific values
const level = await getBatteryLevelAsync(); // 0-1
const state = await getBatteryStateAsync(); // 'charging' | 'full' | 'unplugged' | 'unknown'
const charging = await isChargingAsync(); // boolean
const lowPowerMode = await isLowPowerModeEnabledAsync(); // boolean (iOS only)

// Listen for changes
const subscription = addBatteryLevelListener((event) => {
  console.log('Battery level changed:', event.batteryLevel);
});

// Don't forget to remove the listener
subscription.remove();
```

## API

### `useBattery()`

React hook that returns battery information and automatically updates when it changes.

**Returns:**
- `batteryInfo: BatteryInfo | null` - Current battery information
- `isLoading: boolean` - Whether the initial load is in progress
- `error: Error | null` - Any error that occurred

### `getBatteryInfoAsync(): Promise<BatteryInfo>`

Gets complete battery information.

### `getBatteryLevelAsync(): Promise<number>`

Gets battery level as a number between 0 and 1, or -1 if unknown.

### `getBatteryStateAsync(): Promise<BatteryState>`

Gets current battery state: `'charging' | 'full' | 'unplugged' | 'unknown'`

### `isChargingAsync(): Promise<boolean>`

Checks if the device is currently charging.

### `isLowPowerModeEnabledAsync(): Promise<boolean>`

Checks if low power mode is enabled (iOS only, always returns `false` on Android and Web).

### Event Listeners

- `addBatteryLevelListener(listener)` - Listen for battery level changes
- `addBatteryStateListener(listener)` - Listen for battery state changes
- `addLowPowerModeListener(listener)` - Listen for low power mode changes (iOS only)

## Types

```typescript
type BatteryState = 'unknown' | 'unplugged' | 'charging' | 'full';

interface BatteryInfo {
  batteryLevel: number; // 0-1, or -1 if unknown
  batteryState: BatteryState;
  isCharging: boolean;
  lowPowerMode: boolean; // iOS only
}
```

## Platform Support

- ✅ iOS
- ✅ Android
- ✅ Web (uses Battery Status API when available)

## Notes

- On iOS, low power mode detection requires iOS 9.0+
- On Web, battery information is only available if the browser supports the Battery Status API
- The module automatically enables battery monitoring on iOS when needed

