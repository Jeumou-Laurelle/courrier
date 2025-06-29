"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { useRouter } from "next/navigation"

interface User {
  id: string
  name: string
  email: string
  role: "admin" | "manager" | "user" | "viewer"
  department: string
  permissions: string[]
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
    email: "admin@luvvix.com",
    password: "admin123",
    role: "admin" as const,
    department: "Direction",
    permissions: ["read", "write", "delete", "admin", "archive", "signature"],
  },
  {
    id: "2",
    name: "Jean Martin",
    email: "manager@luvvix.com",
    password: "manager123",
    role: "manager" as const,
    department: "Secrétariat",
    permissions: ["read", "write", "assign", "validate"],
  },
  {
    id: "3",
    name: "Sophie Laurent",
    email: "user@luvvix.com",
    password: "user123",
    role: "user" as const,
    department: "Comptabilité",
    permissions: ["read", "write", "comment"],
  },
  {
    id: "4",
    name: "Pierre Durand",
    email: "viewer@luvvix.com",
    password: "viewer123",
    role: "viewer" as const,
    department: "Ressources Humaines",
    permissions: ["read"],
  },
]

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Vérifier si l'utilisateur est connecté au chargement
    const savedUser = localStorage.getItem("luvvix_user")
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser))
      } catch (error) {
        console.error("Erreur lors de la récupération de l'utilisateur:", error)
        localStorage.removeItem("luvvix_user")
      }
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
      localStorage.setItem("luvvix_user", JSON.stringify(userWithoutPassword))
      setIsLoading(false)
      return true
    }

    setIsLoading(false)
    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("luvvix_user")
    router.push("/login")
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
