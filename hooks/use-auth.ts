"use client"

import { useCallback, useEffect, useState } from "react"

const STORAGE_KEY = "mock_auth"
const MOCK_USER = { email: "demo@libertywaste.com", password: "waste123", name: "Dispatch Admin" }

export interface AuthUser {
  email: string
  name: string
}

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const stored = typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null
    if (stored) {
      try {
        setUser(JSON.parse(stored))
      } catch {
        setUser(null)
      }
    }
    setLoading(false)
  }, [])

  const login = useCallback(async (email: string, password: string) => {
    if (email === MOCK_USER.email && password === MOCK_USER.password) {
      const authUser = { email: MOCK_USER.email, name: MOCK_USER.name }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(authUser))
      setUser(authUser)
      return { success: true }
    }
    return { success: false, error: "Invalid credentials" }
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY)
    setUser(null)
  }, [])

  return { user, loading, login, logout }
}
