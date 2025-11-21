import { useEffect, useState } from 'react';
import ExpoNativeCalls from './ExpoNativeCallsModule';

export function useBattery() {
  const [level, setLevel] = useState<number | null>(null);
  const [info, setInfo] = useState<{
    brand: string;
    model: string;
    os: string;
    version: string;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const battery = await ExpoNativeCalls.getBatteryLevelAsync();
        const device = await ExpoNativeCalls.getDeviceInfoAsync();
        setLevel(battery);
        setInfo(device);
        setIsLoading(false);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Failed to get battery info'));
        setIsLoading(false);
      }
    })();
  }, []);

  return { level, info, isLoading, error };
}

