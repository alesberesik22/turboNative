export interface BackgroundProcessExampleProps {
  /**
   * Title for the background process example
   */
  title?: string;
}

export interface BackgroundTaskState {
  isRegistered: boolean;
  status: 'available' | 'restricted' | null;
  lastExecutionTime: string | null;
  executionCount: number;
  isLoading: boolean;
  error: string | null;
}

