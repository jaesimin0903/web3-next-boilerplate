/**
 * API Client - 백엔드 전환을 위한 추상화 레이어
 *
 * 프로토타입: Next.js API Routes 사용 (/api/*)
 * 프로덕션: 외부 백엔드 API로 전환 가능
 *
 * 환경변수:
 * - NEXT_PUBLIC_API_URL: 외부 백엔드 URL (설정 시 외부 API 사용)
 * - 미설정 시: 내부 API Routes 사용
 */

// 외부 백엔드 URL (없으면 내부 API Routes 사용)
const EXTERNAL_API_URL = process.env.NEXT_PUBLIC_API_URL;

// API 기본 URL 결정
export const API_BASE_URL = EXTERNAL_API_URL || '';

// 외부 백엔드 사용 여부
export const isExternalBackend = !!EXTERNAL_API_URL;

type RequestOptions = {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  body?: unknown;
  headers?: Record<string, string>;
  cache?: RequestCache;
  next?: NextFetchRequestConfig;
  responseType?: 'json' | 'blob' | 'text';
};

type NextFetchRequestConfig = {
  revalidate?: number | false;
  tags?: string[];
};

/**
 * API 요청을 보내는 기본 함수
 * 내부/외부 API 자동 전환
 */
export async function apiRequest<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  const { method = 'GET', body, headers = {}, cache, next, responseType = 'json' } = options;

  const url = `${API_BASE_URL}${endpoint}`;

  const fetchOptions: RequestInit & { next?: NextFetchRequestConfig } = {
    method,
    headers: {
      ...(responseType === 'json' ? { 'Content-Type': 'application/json' } : {}),
      ...headers,
      // 외부 백엔드 사용 시 인증 헤더 추가
      ...(isExternalBackend && process.env.NEXT_PUBLIC_API_KEY
        ? { 'X-API-Key': process.env.NEXT_PUBLIC_API_KEY }
        : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
    ...(cache ? { cache } : {}),
    ...(next ? { next } : {}),
  };

  const response = await fetch(url, fetchOptions);

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'API Error' }));
    throw new ApiError(response.status, error.message || error.error || 'Unknown error');
  }

  if (responseType === 'blob') {
    return response.blob() as Promise<T>;
  }
  if (responseType === 'text') {
    return response.text() as Promise<T>;
  }

  return response.json();
}

/**
 * API 에러 클래스
 */
export class ApiError extends Error {
  constructor(
    public status: number,
    message: string
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

/**
 * GET 요청 헬퍼
 */
export function apiGet<T>(endpoint: string, options?: Omit<RequestOptions, 'method' | 'body'>) {
  return apiRequest<T>(endpoint, { ...options, method: 'GET' });
}

/**
 * POST 요청 헬퍼
 */
export function apiPost<T>(endpoint: string, body?: unknown, options?: Omit<RequestOptions, 'method' | 'body'>) {
  return apiRequest<T>(endpoint, { ...options, method: 'POST', body });
}

/**
 * PUT 요청 헬퍼
 */
export function apiPut<T>(endpoint: string, body?: unknown, options?: Omit<RequestOptions, 'method' | 'body'>) {
  return apiRequest<T>(endpoint, { ...options, method: 'PUT', body });
}

/**
 * DELETE 요청 헬퍼
 */
export function apiDelete<T>(endpoint: string, options?: Omit<RequestOptions, 'method' | 'body'>) {
  return apiRequest<T>(endpoint, { ...options, method: 'DELETE' });
}