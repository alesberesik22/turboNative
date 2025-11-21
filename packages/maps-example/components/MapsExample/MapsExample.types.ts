export interface MapsExampleProps {
  /**
   * Title for the maps example
   */
  title?: string;
}

export interface Location {
  latitude: number;
  longitude: number;
  accuracy?: number | null;
  altitude?: number | null;
  heading?: number | null;
  speed?: number | null;
}

export interface MapsState {
  hasPermission: boolean | null;
  currentLocation: Location | null;
  isTracking: boolean;
  error: string | null;
  isLoading: boolean;
}

