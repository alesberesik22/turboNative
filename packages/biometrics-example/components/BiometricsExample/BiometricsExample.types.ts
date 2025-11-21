export interface BiometricsExampleProps {
  /**
   * Title for the biometrics example
   */
  title?: string;
}

export interface BiometricState {
  isAvailable: boolean;
  supportedTypes: string[];
  isAuthenticated: boolean;
  error: string | null;
  isLoading: boolean;
}

