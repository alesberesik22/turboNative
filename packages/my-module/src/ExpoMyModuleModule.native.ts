import { requireNativeModule } from 'expo-modules-core';

export default requireNativeModule<{
  hello(): string;
}>('ExpoMyModule');

