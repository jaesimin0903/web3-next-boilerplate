/**
 * Auth API 모듈
 */

import { apiGet, apiPost } from '@/lib/api/client';

/**
 * Nonce 조회
 */
export async function getNonce(): Promise<{ nonce: string }> {
  return apiGet('/api/auth/nonce');
}

/**
 * QuickAuth 토큰 검증
 */
export async function validateToken(token: string): Promise<{ user: { fid: number } | null }> {
  return apiPost('/api/auth/validate', { token });
}