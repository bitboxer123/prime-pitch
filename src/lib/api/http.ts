import { authConfig } from '@/config/auth';
import type { ApiErrorBody } from '@/types';
import { ApiError } from './errors';

type RequestOptions = {
  method?: 'GET' | 'POST';
  body?: unknown;
};

/** Запрос к API NestJS. Cookie сессии браузер отправляет сам (credentials: 'include') */
export async function request<T>(path: string, { method = 'GET', body }: RequestOptions = {}): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${authConfig.apiUrl}${path}`, {
      method,
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError({ code: 'SERVER_UNAVAILABLE' });
  }

  if (response.status === 204) return undefined as T;

  const data: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    const errorBody = data as Partial<ApiErrorBody> | null;
    if (errorBody?.code) throw new ApiError(errorBody as ApiErrorBody);
    if (response.status === 401) throw new ApiError({ code: 'UNAUTHORIZED' });
    if (response.status === 429) throw new ApiError({ code: 'RATE_LIMITED' });
    throw new ApiError({ code: response.status >= 500 ? 'SERVER_UNAVAILABLE' : 'VALIDATION_ERROR' });
  }

  return data as T;
}
