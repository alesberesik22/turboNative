export interface ApiIntegrationExampleProps {
  /**
   * API endpoint URL to fetch data from
   */
  apiUrl?: string;
  /**
   * Title for the API integration example
   */
  title?: string;
}

export interface ApiResponse {
  id: number;
  title: string;
  body: string;
  userId: number;
}

export interface ApiState {
  data: ApiResponse | null;
  loading: boolean;
  error: string | null;
}

