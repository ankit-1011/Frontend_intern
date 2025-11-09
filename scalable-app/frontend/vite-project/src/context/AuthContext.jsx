import React, { createContext, useContext, useEffect, useState } from 'react'
import api from '../lib/api'

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  const fetchMe = async () => {
    try {
      const res = await api.get('/auth/me')
      setUser(res.data)
    } catch (err) {
      console.error("Failed to fetch user:", err.message)
      setUser(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchMe() }, [])

  const login = async (email, password) => {
    await api.post('/auth/login', { email, password })
    return fetchMe()
  }

  const register = async (name, email, password) => {
    await api.post('/auth/register', { name, email, password })
    return fetchMe()
  }

  const logout = async () => {
    await api.post('/auth/logout')
    setUser(null)
  }

  // ✅ Return the context provider
  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
