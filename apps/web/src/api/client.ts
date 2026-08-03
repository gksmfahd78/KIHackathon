import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { useSessionStore } from '../stores/session-store';

const baseURL = import.meta.env.VITE_API_URL ?? '/api/v1';

interface RetryableRequest extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

interface RefreshResponse {
  accessToken: string;
  refreshToken: string;
}

export const apiClient = axios.create({ baseURL, timeout: 10_000 });
const refreshClient = axios.create({ baseURL, timeout: 10_000 });
let refreshPromise: Promise<RefreshResponse> | null = null;

apiClient.interceptors.request.use((config) => {
  const token = useSessionStore.getState().accessToken;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

apiClient.interceptors.response.use(undefined, async (error: AxiosError) => {
  const request = error.config as RetryableRequest | undefined;
  const session = useSessionStore.getState();
  if (error.response?.status !== 401 || !request || request._retry || !session.refreshToken) {
    throw error;
  }

  request._retry = true;
  refreshPromise ??= refreshClient.post<RefreshResponse>('/auth/refresh', { refreshToken: session.refreshToken })
    .then(({ data }) => data)
    .finally(() => { refreshPromise = null; });

  try {
    const tokens = await refreshPromise;
    session.setTokens(tokens.accessToken, tokens.refreshToken);
    request.headers.Authorization = `Bearer ${tokens.accessToken}`;
    return apiClient(request);
  } catch (refreshError) {
    session.clear();
    throw refreshError;
  }
});
