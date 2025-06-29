"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

interface User {
  id: string
  name: string
  email: string
  role: "admin" | "manager" | "user"
  department?: string
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Comptes de démonstration
const demoAccounts = [
  {
    id: "1",
    name: "Marie Dubois",
    email: "marie.dubois@luvvix.com",
    password: "demo123",
    role: "admin" as const,
    department: "Direction",
  },
  {
    id: "2",
    name: "Jean Martin",
    email: "jean.martin@luvvix.com",
    password: "demo123",
    role: "manager" as const,
    department: "Secrétariat",
  },
  {
    id: "3",
    name: "Sophie Laurent",
    email: "sophie.laurent@luvvix.com",
    password: "demo123",
    role: "user" as const,
    department: "Comptabilité",
  },
]

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Vérifier si l'utilisateur est déjà connecté
    const savedUser = localStorage.getItem("luvvix-user")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true)

    // Simulation d'une requête API
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const account = demoAccounts.find((acc) => acc.email === email && acc.password === password)

    if (account) {
      const { password: _, ...userWithoutPassword } = account
      setUser(userWithoutPassword)
      localStorage.setItem("luvvix-user", JSON.stringify(userWithoutPassword))
      setIsLoading(false)
      return true
    }

    setIsLoading(false)
    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("luvvix-user")
  }

  return <AuthContext.Provider value={{ user, login, logout, isLoading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
