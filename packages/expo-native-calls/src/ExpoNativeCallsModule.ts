import { requireNativeModule } from 'expo-modules-core';

export type ExpoNativeCallsModuleEvents = {};

interface ExpoNativeCallsModuleInterface {
  getBatteryLevelAsync(): Promise<number>;
  getDeviceInfoAsync(): Promise<{ brand: string; model: string; os: string; version: string }>;
}

export default requireNativeModule<ExpoNativeCallsModuleInterface>('ExpoNativeCalls');
