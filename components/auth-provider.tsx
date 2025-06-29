"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { useRouter, usePathname } from "next/navigation"

interface User {
  id: string
  username: string
  name: string
  email: string
  role: string
  department: string
  permissions: string[]
  avatar: string
}

interface AuthContextType {
  user: User | null
  login: (username: string, password: string) => Promise<boolean>
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Utilisateurs de démonstration
const demoUsers: Record<string, { password: string; user: User }> = {
  admin: {
    password: "admin123",
    user: {
      id: "1",
      username: "admin",
      name: "Pierre Durand",
      email: "pierre.durand@luvvix.com",
      role: "Administrateur",
      department: "Direction",
      permissions: ["read", "write", "admin", "validate", "manage_users"],
      avatar: "PD",
    },
  },
  manager: {
    password: "manager123",
    user: {
      id: "2",
      username: "manager",
      name: "Sophie Leroy",
      email: "sophie.leroy@luvvix.com",
      role: "Gestionnaire",
      department: "Courrier",
      permissions: ["read", "write", "validate"],
      avatar: "SL",
    },
  },
  user: {
    password: "user123",
    user: {
      id: "3",
      username: "user",
      name: "Jean Martin",
      email: "jean.martin@luvvix.com",
      role: "Utilisateur",
      department: "Comptabilité",
      permissions: ["read", "write"],
      avatar: "JM",
    },
  },
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    // Vérifier si l'utilisateur est connecté au chargement
    const savedUser = localStorage.getItem("luvvix_user")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setIsLoading(false)
  }, [])

  useEffect(() => {
    // Rediriger vers login si pas connecté (sauf si déjà sur la page login)
    if (!isLoading && !user && pathname !== "/login") {
      router.push("/login")
    }
  }, [user, isLoading, pathname, router])

  const login = async (username: string, password: string): Promise<boolean> => {
    const account = demoUsers[username.toLowerCase()]

    if (account && account.password === password) {
      setUser(account.user)
      localStorage.setItem("luvvix_user", JSON.stringify(account.user))
      return true
    }

    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("luvvix_user")
    router.push("/login")
  }

  // Ne pas rendre les enfants si on est en train de charger ou si pas connecté
  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600">Chargement...</p>
        </div>
      </div>
    )
  }

  if (!user && pathname !== "/login") {
    return null // La redirection se fera via useEffect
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
