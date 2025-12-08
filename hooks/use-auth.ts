"use client"

import { useCallback, useEffect, useState } from "react"

const STORAGE_KEY = "mock_auth"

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
    // Accept any non-empty credentials for mock auth
    if (email && password) {
      const authUser = { email, name: "Dispatch Admin" }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(authUser))
      setUser(authUser)
      return { success: true }
    }
    return { success: false, error: "Please provide email and password" }
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY)
    setUser(null)
  }, [])

  return { user, loading, login, logout }
}
