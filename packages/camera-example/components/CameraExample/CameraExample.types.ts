export interface CameraExampleProps {
  /**
   * Title for the camera example
   */
  title?: string;
}

export type CameraFacing = 'front' | 'back';

export interface CameraState {
  hasPermission: boolean | null;
  type: CameraFacing;
  isRecording: boolean;
  recordedVideoUri: string | null;
  capturedPhotoUri: string | null;
  error: string | null;
}

