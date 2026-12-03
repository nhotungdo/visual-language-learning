export const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')

import { handleApiError } from './errorHandler'

const TOKEN_KEY = 'accessToken'
const REFRESH_TOKEN_KEY = 'refreshToken'
const USER_KEY = 'user'

export const SESSION_EXPIRED_EVENT = 'auth:session-expired'

export const getToken = () => localStorage.getItem(TOKEN_KEY)

/**
 * Headers xác thực dùng cho mọi request khi người dùng đã đăng nhập.
 * Đọc token trực tiếp từ localStorage để luôn lấy giá trị mới nhất sau refresh.
 */
export const getAuthHeaders = () => {
  const token = getToken()
  return token ? { Authorization: `Bearer ${token}` } : {}
}

/**
 * Xóa session ở client và phát sự kiện để AuthContext (và UI) cập nhật trạng thái đăng nhập.
 */
export const clearAuthSession = () => {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(REFRESH_TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
  window.dispatchEvent(new CustomEvent(SESSION_EXPIRED_EVENT))
}

/**
 * Gọi refresh-token để đổi cặp token mới (backend sẽ rotate refresh token).
 * Trả về true nếu refresh thành công và token mới đã được lưu.
 */
const performRefreshTokens = async () => {
  const accessToken = localStorage.getItem(TOKEN_KEY)
  const refreshToken = localStorage.getItem(REFRESH_TOKEN_KEY)
  if (!accessToken || !refreshToken) return false

  try {
    const response = await fetch(`${API_URL}/api/auth/refresh-token`, {
      method: 'POST',
      signal: AbortSignal.timeout(12000),
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ accessToken, refreshToken })
    })

    if (!response.ok) return false

    const data = await response.json()
    if (localStorage.getItem(TOKEN_KEY) !== accessToken) return false
    localStorage.setItem(TOKEN_KEY, data.token)
    localStorage.setItem(REFRESH_TOKEN_KEY, data.refreshToken)
    localStorage.setItem(USER_KEY, JSON.stringify(data.user))
    return true
  } catch {
    return false
  }
}

let refreshInFlight = null
const refreshTokens = () => {
  refreshInFlight ??= performRefreshTokens().finally(() => { refreshInFlight = null })
  return refreshInFlight
}

/**
 * Request helper trung tâm:
 * - Tự gắn Authorization header khi có token.
 * - Khi gặp 401 từ API bảo vệ: thử refresh token MỘT lần rồi retry request gốc.
 *   (Thay thế interval refresh 6 ngày — token được đổi đúng lúc cần, không phụ thuộc tab hoạt động.)
 * - Không tự refresh cho chính các endpoint /api/auth/* để tránh vòng lặp.
 */
export const request = async (path, options = {}, retried = false) => {
  const url = `${API_URL}${path}`
  const needsAuth = !path.startsWith('/api/auth/')
  const headers = {
    ...(options.headers || {}),
    ...(needsAuth ? getAuthHeaders() : {})
  }

  try {
    const response = await fetch(url, { ...options, headers })

    if (response.status === 401 && needsAuth && !retried) {
      const refreshed = await refreshTokens()
      if (refreshed) {
        return await request(path, options, true)
      }
      // Refresh thất bại (token hết hạn từ backend) → xóa session, yêu cầu đăng nhập lại
      clearAuthSession()
    }

    // If response is not JSON, still return the raw response
    const contentType = response.headers.get('content-type') || ''
    let data = null
    if (contentType.includes('application/json')) {
      data = await response.json()
    }

    if (!response.ok) {
      const validationMessage = data?.errors ? Object.values(data.errors).flat()[0] : null
      const err = new Error(data?.message || validationMessage || 'Request failed')
      err.response = { status: response.status, data }
      throw err
    }

    return { ok: true, status: response.status, data, response }
  } catch (error) {
    if (error.name === 'AbortError' || error.name === 'TimeoutError') throw error
    throw handleApiError(error, url)
  }
}

export const api = {
  // Auth endpoints (không cần Authorization, trừ logout)
  register: async (fullName, email, password) => {
    return await request('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName, email, password })
    })
  },

  login: async (email, password) => {
    return await request('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    })
  },

  googleLogin: async (idToken) => {
    return await request('/api/auth/google-login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken })
    })
  },

  refreshToken: async (accessToken, refreshToken) => {
    return await request('/api/auth/refresh-token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ accessToken, refreshToken })
    })
  },

  logout: async (token) => {
    return await request('/api/auth/logout', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // Token truyền vào có độ ưu tiên cao hơn header tự động (nếu có)
        ...getAuthHeaders(),
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      }
    })
  },

  // User endpoints (tự gắn Authorization)
  getProfile: async () => {
    return await request('/api/user/profile')
  },

  updateProfile: async (data) => {
    return await request('/api/user/profile', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
  },

  // Reference endpoints (public)
  getLanguages: async () => {
    return await request('/api/reference/languages')
  },

  getExams: async () => {
    return await request('/api/reference/exams')
  },

  // Vocabulary endpoints (tự gắn Authorization)
  // params: { level, topic, language, search } — tất cả optional
  getVocabularies: async (params = {}) => {
    const qs = Object.entries(params)
      .filter(([, v]) => v !== undefined && v !== null && v !== '')
      .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
      .join('&')
    return await request(`/api/vocabularies${qs ? `?${qs}` : ''}`)
  },

  // Liệt kê chủ đề (category) + số từ mỗi chủ đề, có thể filter theo language (EN/JP)
  getTopics: async (language) => {
    const qs = language ? `?language=${encodeURIComponent(language)}` : ''
    return await request(`/api/vocabularies/topics${qs}`)
  },

  addVocabulary: async (data) => {
    return await request('/api/vocabularies', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
  },

  deleteVocabulary: async (id) => {
    return await request(`/api/vocabularies/${id}`, {
      method: 'DELETE'
    })
  }
}

export default api
