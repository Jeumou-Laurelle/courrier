"use client"

import type React from "react"

import { createContext, useContext, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useAuth } from "@/components/auth-provider"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import {
  Home,
  Mail,
  Send,
  Archive,
  Users,
  FileSignature,
  Search,
  Bell,
  Settings,
  Menu,
  Plus,
  Eye,
  Download,
  FolderOpen,
  LogOut,
  User,
  HardDrive,
  PenTool,
} from "lucide-react"

interface NavigationContextType {
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined)

export function NavigationProvider({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { user, logout } = useAuth()
  const pathname = usePathname()

  // Ne pas afficher la navigation sur la page de login
  if (pathname === "/login" || !user) {
    return <>{children}</>
  }

  const navigationItems = [
    {
      name: "Tableau de bord",
      href: "/",
      icon: Home,
      badge: null,
      description: "Vue d'ensemble",
    },
    {
      name: "Courrier entrant",
      href: "/courrier-entrant",
      icon: Mail,
      badge: "24",
      description: "Nouveaux courriers",
    },
    {
      name: "Courrier sortant",
      href: "/courrier-sortant",
      icon: Send,
      badge: "8",
      description: "À envoyer",
    },
    {
      name: "GED",
      href: "/ged",
      icon: HardDrive,
      badge: null,
      description: "Gestion documentaire",
    },
    {
      name: "Parapheur",
      href: "/parapheur",
      icon: PenTool,
      badge: "5",
      description: "Circuits de validation",
    },
    {
      name: "Archives",
      href: "/archives",
      icon: Archive,
      badge: null,
      description: "Documents archivés",
    },
    {
      name: "Administration",
      href: "/administration",
      icon: Users,
      badge: null,
      description: "Gestion des utilisateurs",
    },
    {
      name: "Signature électronique",
      href: "/signature-electronique",
      icon: FileSignature,
      badge: "3",
      description: "Documents à signer",
    },
  ]

  const quickActions = [
    { name: "Nouveau courrier", icon: Plus, href: "/courrier-entrant" },
    { name: "Consulter", icon: Eye, href: "/courrier-entrant" },
    { name: "Télécharger", icon: Download, href: "/archives" },
    { name: "Dossier", icon: FolderOpen, href: "/ged" },
  ]

  return (
    <NavigationContext.Provider value={{ sidebarOpen, setSidebarOpen }}>
      <div className="min-h-screen bg-slate-50">
        {/* Header */}
        <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
          <div className="flex h-16 items-center px-4">
            {/* Mobile menu button */}
            <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-72 p-0">
                <MobileSidebar items={navigationItems} quickActions={quickActions} />
              </SheetContent>
            </Sheet>

            {/* Logo */}
            <div className="flex items-center space-x-2 md:mr-6">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">L</span>
              </div>
              <span className="font-bold text-slate-900 hidden sm:block">LuvviX Courrier</span>
            </div>

            {/* Search */}
            <div className="flex-1 max-w-md mx-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input placeholder="Rechercher..." className="pl-10 bg-slate-50 border-slate-200 focus:bg-white" />
              </div>
            </div>

            {/* Right side */}
            <div className="flex items-center space-x-3">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-red-500 text-white text-xs">
                  3
                </Badge>
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                    <Avatar className="h-10 w-10 bg-gradient-to-br from-blue-600 to-purple-600">
                      <AvatarFallback className="text-white font-medium">
                        {user?.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <div className="flex items-center justify-start gap-2 p-2">
                    <div className="flex flex-col space-y-1 leading-none">
                      <p className="font-medium">{user?.name}</p>
                      <p className="w-[200px] truncate text-sm text-muted-foreground">{user?.role}</p>
                    </div>
                  </div>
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
                    <span>Déconnexion</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        <div className="flex">
          {/* Desktop Sidebar */}
          <aside className="hidden md:flex w-72 flex-col fixed inset-y-0 top-16 z-40">
            <DesktopSidebar items={navigationItems} quickActions={quickActions} />
          </aside>

          {/* Main content */}
          <main className="flex-1 md:ml-72">{children}</main>
        </div>
      </div>
    </NavigationContext.Provider>
  )
}

function DesktopSidebar({
  items,
  quickActions,
}: {
  items: any[]
  quickActions: any[]
}) {
  const pathname = usePathname()

  return (
    <div className="flex flex-col h-full bg-white border-r border-slate-200">
      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {items.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link key={item.href} href={item.href}>
              <div
                className={`flex items-center justify-between p-3 rounded-lg transition-all duration-200 group ${
                  isActive
                    ? "bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 border border-blue-200"
                    : "text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <div className="flex items-center space-x-3">
                  <item.icon className={`h-5 w-5 ${isActive ? "text-blue-600" : "text-slate-500"}`} />
                  <div>
                    <span className="font-medium">{item.name}</span>
                    <p className="text-xs text-slate-500 mt-0.5">{item.description}</p>
                  </div>
                </div>
                {item.badge && (
                  <Badge className={`${isActive ? "bg-blue-100 text-blue-700" : "bg-slate-100 text-slate-600"}`}>
                    {item.badge}
                  </Badge>
                )}
              </div>
            </Link>
          )
        })}
      </nav>

      {/* Quick Actions */}
      <div className="p-4 border-t border-slate-200">
        <h3 className="text-sm font-semibold text-slate-900 mb-3">Actions rapides</h3>
        <div className="grid grid-cols-2 gap-2">
          {quickActions.map((action) => (
            <Link key={action.name} href={action.href}>
              <Button variant="outline" size="sm" className="w-full justify-start bg-transparent hover:bg-slate-50">
                <action.icon className="h-4 w-4 mr-2" />
                <span className="truncate">{action.name}</span>
              </Button>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

function MobileSidebar({
  items,
  quickActions,
}: {
  items: any[]
  quickActions: any[]
}) {
  const pathname = usePathname()
  const { setSidebarOpen } = useContext(NavigationContext)!

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="p-4 border-b border-slate-200">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">L</span>
          </div>
          <span className="font-bold text-slate-900">LuvviX Courrier</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {items.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link key={item.href} href={item.href} onClick={() => setSidebarOpen(false)}>
              <div
                className={`flex items-center justify-between p-3 rounded-lg transition-all duration-200 ${
                  isActive
                    ? "bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 border border-blue-200"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center space-x-3">
                  <item.icon className={`h-5 w-5 ${isActive ? "text-blue-600" : "text-slate-500"}`} />
                  <span className="font-medium">{item.name}</span>
                </div>
                {item.badge && (
                  <Badge className={`${isActive ? "bg-blue-100 text-blue-700" : "bg-slate-100 text-slate-600"}`}>
                    {item.badge}
                  </Badge>
                )}
              </div>
            </Link>
          )
        })}
      </nav>

      {/* Quick Actions */}
      <div className="p-4 border-t border-slate-200">
        <h3 className="text-sm font-semibold text-slate-900 mb-3">Actions rapides</h3>
        <div className="space-y-2">
          {quickActions.map((action) => (
            <Link key={action.name} href={action.href} onClick={() => setSidebarOpen(false)}>
              <Button variant="outline" size="sm" className="w-full justify-start bg-transparent hover:bg-slate-50">
                <action.icon className="h-4 w-4 mr-2" />
                {action.name}
              </Button>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export function useNavigation() {
  const context = useContext(NavigationContext)
  if (context === undefined) {
    throw new Error("useNavigation must be used within a NavigationProvider")
  }
  return context
}

/**
 * Alias simple pour les anciens imports : permet d’utiliser
 * `import { Navigation } from "@/components/navigation"`
 * sans modifier tout le code existant.
 */
export const Navigation = NavigationProvider
