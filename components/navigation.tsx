"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Mail,
  Search,
  Plus,
  Upload,
  Archive,
  Settings,
  Bell,
  User,
  BarChart3,
  Zap,
  Shield,
  KeyIcon as SignatureIcon,
  ChevronDown,
  Menu,
  X,
} from "lucide-react"

interface NavigationProviderProps {
  children: React.ReactNode
}

export function NavigationProvider({ children }: NavigationProviderProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const pathname = usePathname()

  const navigationItems = [
    { name: "Tableau de bord", href: "/", icon: BarChart3, count: null },
    { name: "Courrier entrant", href: "/courrier-entrant", icon: Mail, count: 24 },
    { name: "Courrier sortant", href: "/courrier-sortant", icon: Upload, count: 8 },
    { name: "Archives", href: "/archives", icon: Archive, count: null },
    { name: "Signature électronique", href: "/signature-electronique", icon: SignatureIcon, count: 5 },
    { name: "Administration", href: "/administration", icon: Settings, count: null },
  ]

  const quickActions = [
    { name: "Nouveau courrier", icon: Plus, color: "bg-blue-600 hover:bg-blue-700", href: "/courrier-entrant" },
    { name: "Scanner document", icon: Upload, color: "bg-emerald-600 hover:bg-emerald-700", href: "/courrier-entrant" },
    {
      name: "Signature électronique",
      icon: SignatureIcon,
      color: "bg-purple-600 hover:bg-purple-700",
      href: "/signature-electronique",
    },
    { name: "Recherche avancée", icon: Search, color: "bg-orange-600 hover:bg-orange-700", href: "/archives" },
  ]

  const workflowStats = [
    { name: "Réception", count: 45, color: "bg-blue-500" },
    { name: "Traitement", count: 32, color: "bg-yellow-500" },
    { name: "Validation", count: 18, color: "bg-purple-500" },
    { name: "Archivage", count: 156, color: "bg-green-500" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      {/* Modern Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200/60 px-6 py-4 sticky top-0 z-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                  <Mail className="h-6 w-6 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white"></div>
              </div>
              <div>
                <Link href="/" className="block">
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                    LuvviX Courrier
                  </h1>
                  <p className="text-sm text-slate-500">Gestion Électronique Avancée</p>
                </Link>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1 bg-slate-100 rounded-full p-1">
              <Link href="/">
                <Button variant={pathname === "/" ? "default" : "ghost"} size="sm" className="rounded-full">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Dashboard
                </Button>
              </Link>
              <Link href="/courrier-entrant">
                <Button
                  variant={pathname === "/courrier-entrant" ? "default" : "ghost"}
                  size="sm"
                  className="rounded-full"
                >
                  <Mail className="h-4 w-4 mr-2" />
                  Courrier
                </Button>
              </Link>
              <Link href="/archives">
                <Button variant={pathname === "/archives" ? "default" : "ghost"} size="sm" className="rounded-full">
                  <Archive className="h-4 w-4 mr-2" />
                  Archives
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <Button variant="ghost" size="sm" className="lg:hidden" onClick={() => setSidebarOpen(!sidebarOpen)}>
              {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>

          <div className="flex items-center space-x-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
              <Input
                placeholder="Rechercher un document, référence..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 w-80 bg-slate-50 border-slate-200 focus:bg-white transition-colors"
              />
            </div>

            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs"></span>
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center space-x-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="/placeholder.svg?height=32&width=32" />
                      <AvatarFallback>AD</AvatarFallback>
                    </Avatar>
                    <div className="hidden md:block text-left">
                      <p className="text-sm font-medium">Admin Système</p>
                      <p className="text-xs text-slate-500">Administrateur</p>
                    </div>
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>Mon compte</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <User className="mr-2 h-4 w-4" />
                    Profil
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Settings className="mr-2 h-4 w-4" />
                    Paramètres
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Shield className="mr-2 h-4 w-4" />
                    Sécurité
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Déconnexion</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Modern Sidebar */}
        <aside
          className={`${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 fixed lg:static inset-y-0 left-0 z-40 w-72 bg-white/50 backdrop-blur-sm border-r border-slate-200/60 transition-transform duration-300 ease-in-out`}
        >
          <div className="p-6 pt-20 lg:pt-6">
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider">Actions Rapides</h3>
                <Button variant="ghost" size="sm">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {quickActions.map((action, index) => (
                  <Link key={index} href={action.href}>
                    <Button
                      className={`${action.color} text-white h-auto p-3 flex flex-col items-center space-y-2 w-full`}
                      onClick={() => setSidebarOpen(false)}
                    >
                      <action.icon className="h-5 w-5" />
                      <span className="text-xs font-medium text-center">{action.name}</span>
                    </Button>
                  </Link>
                ))}
              </div>
            </div>

            <nav className="space-y-2">
              <div className="mb-4">
                <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-3">Navigation</h3>
              </div>

              {navigationItems.map((item, index) => {
                const isActive = pathname === item.href
                return (
                  <Link key={index} href={item.href}>
                    <Button
                      variant={isActive ? "default" : "ghost"}
                      className={`w-full justify-between h-11 ${
                        isActive
                          ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                          : "hover:bg-slate-100"
                      }`}
                      onClick={() => setSidebarOpen(false)}
                    >
                      <div className="flex items-center">
                        <item.icon className="mr-3 h-4 w-4" />
                        <span className="font-medium">{item.name}</span>
                      </div>
                      {item.count && (
                        <Badge variant={isActive ? "secondary" : "outline"} className="ml-auto">
                          {item.count}
                        </Badge>
                      )}
                    </Button>
                  </Link>
                )
              })}
            </nav>

            <div className="mt-8 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-100">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <Zap className="h-4 w-4 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">Workflow Actuel</h4>
                  <p className="text-xs text-slate-600">Progression en temps réel</p>
                </div>
              </div>
              <div className="space-y-2">
                {workflowStats.map((stat, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className={`w-2 h-2 rounded-full ${stat.color}`}></div>
                      <span className="text-sm text-slate-700">{stat.name}</span>
                    </div>
                    <span className="text-sm font-semibold text-slate-900">{stat.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Overlay for mobile */}
        {sidebarOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
        )}

        {/* Main Content */}
        <main className="flex-1 min-h-screen">{children}</main>
      </div>
    </div>
  )
}
