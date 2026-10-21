import { createContext, useContext, useState, useEffect } from 'react'
import api, { SESSION_EXPIRED_EVENT } from '../utils/api'

const AuthContext = createContext(null)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for existing session
    const token = localStorage.getItem('accessToken')
    const storedUser = localStorage.getItem('user')

    if (token && storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)

    // Lắng nghe sự kiện session hết hạn từ api.js:
    // api.js tự refresh token khi gặp 401; nếu refresh thất bại nó sẽ clear
    // localStorage và phát sự kiện này → đồng bộ state đăng nhập (> 7 ngày token hết hạn).
    const handleSessionExpired = () => setUser(null)
    window.addEventListener(SESSION_EXPIRED_EVENT, handleSessionExpired)
    return () => window.removeEventListener(SESSION_EXPIRED_EVENT, handleSessionExpired)
  }, [])

  const login = (authData) => {
    localStorage.setItem('accessToken', authData.token)
    localStorage.setItem('refreshToken', authData.refreshToken)
    localStorage.setItem('user', JSON.stringify(authData.user))
    setUser(authData.user)
  }

  const logout = async () => {
    const token = localStorage.getItem('accessToken')

    if (token) {
      try {
        await api.logout(token)
      } catch (error) {
        console.error('Logout error:', error)
      }
    }

    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
    localStorage.removeItem('user')
    setUser(null)
  }

  const updateUser = (updatedUser) => {
    localStorage.setItem('user', JSON.stringify(updatedUser))
    setUser(updatedUser)
  }

  return (
    <AuthContext.Provider value={{ user, token: localStorage.getItem('accessToken'), login, logout, updateUser, loading }}>
      {children}
    </AuthContext.Provider>
  )
}
