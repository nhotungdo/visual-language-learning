export const API_URL: string
export const SESSION_EXPIRED_EVENT: string
export function request<T = unknown>(path: string, options?: RequestInit, retried?: boolean): Promise<{ ok: boolean; status: number; data: T; response: Response }>
export function clearAuthSession(): void
export function getToken(): string | null
