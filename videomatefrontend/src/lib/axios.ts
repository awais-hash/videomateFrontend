import type { ApiErrorResponse } from '@/types/api';
import axios, {AxiosError, type InternalAxiosRequestConfig} from 'axios'



export const api = axios.create({
  baseURL: "/api/v1",
  withCredentials: true,
});

type RetryConfig = InternalAxiosRequestConfig & { _retry?: boolean };

let refreshPromise: Promise<unknown> | null = null;

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<ApiErrorResponse>) => {
    const original = error.config as RetryConfig | undefined;
    const isRefreshRequest = original?.url?.includes("/users/refresh-access-token");
    const tokenExpired =
      error.response?.status === 401 &&
      error.response.data?.message?.startsWith("Unauthorized");

    if (!tokenExpired || !original || original._retry || isRefreshRequest) {
      return Promise.reject(error);
    }

    original._retry = true;
    refreshPromise ??= api.post("/users/refresh-access-token").finally(() => {
      refreshPromise = null;
    });

    try {
      await refreshPromise;
    } catch {
      return Promise.reject(error);
    }

    return api(original);
  }
);

export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    return error.response?.data?.message ?? error.message;
  }
  return "Something went wrong";
}