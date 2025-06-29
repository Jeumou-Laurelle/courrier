"use client"

import React, { useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { useAuth } from "@/components/auth-provider"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import {
  Mail,
  Send,
  Archive,
  Settings,
  FileText,
  Home,
  Menu,
  Bell,
  Search,
  Plus,
  LogOut,
  User,
  HardDrive,
  PenTool,
} from "lucide-react"

const navigation = [
  {
    name: "Tableau de bord",
    href: "/",
    icon: Home,
    description: "Vue d'ensemble du système",
  },
  {
    name: "Courrier entrant",
    href: "/courrier-entrant",
    icon: Mail,
    badge: 12,
    description: "Nouveaux courriers reçus",
  },
  {
    name: "Courrier sortant",
    href: "/courrier-sortant",
    icon: Send,
    badge: 3,
    description: "Courriers à envoyer",
  },
  {
    name: "GED",
    href: "/ged",
    icon: HardDrive,
    description: "Gestion électronique de documents",
  },
  {
    name: "Parapheur",
    href: "/parapheur",
    icon: PenTool,
    badge: 5,
    description: "Circuits de validation",
  },
  {
    name: "Archives",
    href: "/archives",
    icon: Archive,
    description: "Documents archivés",
  },
  {
    name: "Administration",
    href: "/administration",
    icon: Settings,
    description: "Gestion des utilisateurs",
  },
]

interface NavigationProps {
  children: React.ReactNode
}

export function NavigationProvider({ children }: NavigationProps) {
  const pathname = usePathname()
  const router = useRouter()
  const { user, logout } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  // Rediriger vers login si pas d'utilisateur
  React.useEffect(() => {
    if (!user && pathname !== "/login") {
      router.push("/login")
    }
  }, [user, pathname, router])

  // Ne pas afficher la navigation sur la page de login
  if (pathname === "/login" || !user) {
    return <>{children}</>
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      // Implémenter la recherche
      console.log("Recherche:", searchQuery)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar Desktop */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col">
        <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-white px-6 pb-4 shadow-lg border-r border-gray-200">
          {/* Logo */}
          <div className="flex h-16 shrink-0 items-center">
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-lg">
                <FileText className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">LuvviX</h1>
                <p className="text-sm text-gray-500">Courrier</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex flex-1 flex-col">
            <ul role="list" className="flex flex-1 flex-col gap-y-7">
              <li>
                <ul role="list" className="-mx-2 space-y-1">
                  {navigation.map((item) => {
                    const isActive = pathname === item.href
                    return (
                      <li key={item.name}>
                        <Link
                          href={item.href}
                          className={cn(
                            "group flex gap-x-3 rounded-lg p-3 text-sm leading-6 font-medium transition-all duration-200",
                            isActive
                              ? "bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 border-l-4 border-blue-600 shadow-sm"
                              : "text-gray-700 hover:text-blue-700 hover:bg-gray-50 hover:shadow-sm",
                          )}
                        >
                          <item.icon
                            className={cn(
                              "h-5 w-5 shrink-0 transition-colors",
                              isActive ? "text-blue-600" : "text-gray-400 group-hover:text-blue-600",
                            )}
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <span className="truncate">{item.name}</span>
                              {item.badge && (
                                <Badge
                                  variant={isActive ? "default" : "secondary"}
                                  className={cn(
                                    "ml-2 text-xs",
                                    isActive ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-600",
                                  )}
                                >
                                  {item.badge}
                                </Badge>
                              )}
                            </div>
                            <p className="text-xs text-gray-500 mt-0.5 truncate">{item.description}</p>
                          </div>
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </li>
            </ul>
          </nav>

          {/* Actions rapides */}
          <div className="border-t border-gray-200 pt-4">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Actions rapides</h3>
            <div className="space-y-2">
              <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                <Plus className="h-4 w-4 mr-2" />
                Nouveau courrier
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                <FileText className="h-4 w-4 mr-2" />
                Scanner document
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="lg:pl-72">
        <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white/95 backdrop-blur-sm px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
          {/* Menu mobile */}
          <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm" className="lg:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Ouvrir le menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72 p-0">
              <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-white px-6 pb-4">
                {/* Logo mobile */}
                <div className="flex h-16 shrink-0 items-center">
                  <div className="flex items-center space-x-3">
                    <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                      <FileText className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h1 className="text-lg font-bold text-gray-900">LuvviX</h1>
                      <p className="text-xs text-gray-500">Courrier</p>
                    </div>
                  </div>
                </div>

                {/* Navigation mobile */}
                <nav className="flex flex-1 flex-col">
                  <ul role="list" className="flex flex-1 flex-col gap-y-7">
                    <li>
                      <ul role="list" className="-mx-2 space-y-1">
                        {navigation.map((item) => {
                          const isActive = pathname === item.href
                          return (
                            <li key={item.name}>
                              <Link
                                href={item.href}
                                onClick={() => setSidebarOpen(false)}
                                className={cn(
                                  "group flex gap-x-3 rounded-lg p-3 text-sm leading-6 font-medium",
                                  isActive
                                    ? "bg-blue-50 text-blue-700"
                                    : "text-gray-700 hover:text-blue-700 hover:bg-gray-50",
                                )}
                              >
                                <item.icon
                                  className={cn(
                                    "h-5 w-5 shrink-0",
                                    isActive ? "text-blue-600" : "text-gray-400 group-hover:text-blue-600",
                                  )}
                                />
                                <div className="flex-1">
                                  <div className="flex items-center justify-between">
                                    <span>{item.name}</span>
                                    {item.badge && (
                                      <Badge variant="secondary" className="ml-2">
                                        {item.badge}
                                      </Badge>
                                    )}
                                  </div>
                                </div>
                              </Link>
                            </li>
                          )
                        })}
                      </ul>
                    </li>
                  </ul>
                </nav>
              </div>
            </SheetContent>
          </Sheet>

          {/* Barre de recherche */}
          <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
            <form onSubmit={handleSearch} className="relative flex flex-1 max-w-md">
              <Search className="pointer-events-none absolute inset-y-0 left-0 h-full w-5 text-gray-400 pl-3" />
              <Input
                className="block h-full w-full border-0 py-0 pl-10 pr-0 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 bg-gray-50 rounded-lg"
                placeholder="Rechercher des documents..."
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </form>
          </div>

          {/* Actions header */}
          <div className="flex items-center gap-x-4 lg:gap-x-6">
            <Button variant="default" size="sm" className="hidden sm:flex">
              <Plus className="h-4 w-4 mr-2" />
              Nouveau
            </Button>

            <Button variant="ghost" size="sm" className="relative">
              <Bell className="h-5 w-5" />
              <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-red-500 text-white">
                3
              </Badge>
              <span className="sr-only">Notifications</span>
            </Button>

            {/* Menu utilisateur */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/placeholder-user.jpg" alt={user.name} />
                    <AvatarFallback className="bg-gradient-to-br from-blue-600 to-purple-600 text-white">
                      {user.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user.name}</p>
                    <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                    <p className="text-xs leading-none text-muted-foreground capitalize">{user.role}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <User className="mr-2 h-4 w-4" />
                  <span>Profil</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Paramètres</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout} className="text-red-600">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Se déconnecter</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Contenu principal */}
        <main className="py-6">
          <div className="px-4 sm:px-6 lg:px-8">{children}</div>
        </main>
      </div>
    </div>
  )
}

// Export par défaut
export default NavigationProvider

// Export nommé pour compatibilité
export { NavigationProvider as Navigation }
