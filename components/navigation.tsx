"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useAuth } from "@/components/auth-provider"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import {
  FileText,
  Mail,
  Send,
  Archive,
  PenTool,
  HardDrive,
  Settings,
  Bell,
  Search,
  Menu,
  LogOut,
  User,
  Shield,
  BarChart3,
} from "lucide-react"

export function Navigation() {
  const { user, logout } = useAuth()
  const pathname = usePathname()
  const router = useRouter()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Ne pas afficher la navigation sur la page de login
  if (pathname === "/login" || !user) {
    return null
  }

  const navigationItems = [
    {
      name: "Tableau de bord",
      href: "/",
      icon: BarChart3,
      description: "Vue d'ensemble et statistiques",
    },
    {
      name: "Courrier entrant",
      href: "/courrier-entrant",
      icon: Mail,
      description: "Gestion des courriers reçus",
      badge: "12",
    },
    {
      name: "Courrier sortant",
      href: "/courrier-sortant",
      icon: Send,
      description: "Création et envoi de courriers",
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
      description: "Circuits de validation",
      badge: "3",
    },
    {
      name: "Signature électronique",
      href: "/signature-electronique",
      icon: Shield,
      description: "Signature numérique",
    },
    {
      name: "Archives",
      href: "/archives",
      icon: Archive,
      description: "Documents archivés",
    },
  ]

  const adminItems = [
    {
      name: "Administration",
      href: "/administration",
      icon: Settings,
      description: "Configuration système",
    },
  ]

  const allItems = user.role === "admin" ? [...navigationItems, ...adminItems] : navigationItems

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/"
    }
    return pathname.startsWith(href)
  }

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        {/* Logo */}
        <div className="mr-6 flex items-center space-x-2">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
            <FileText className="h-5 w-5 text-white" />
          </div>
          <span className="hidden font-bold sm:inline-block">LuvviX Courrier</span>
        </div>

        {/* Navigation desktop */}
        <div className="mr-4 hidden md:flex">
          <nav className="flex items-center space-x-1">
            {allItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <Button variant={isActive(item.href) ? "default" : "ghost"} className="relative h-9 px-3" size="sm">
                  <item.icon className="mr-2 h-4 w-4" />
                  {item.name}
                  {item.badge && (
                    <Badge className="ml-2 h-5 w-5 rounded-full p-0 text-xs" variant="destructive">
                      {item.badge}
                    </Badge>
                  )}
                </Button>
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          {/* Barre de recherche */}
          <div className="w-full flex-1 md:w-auto md:flex-none">
            <Button
              variant="outline"
              className="relative h-9 w-full justify-start text-sm text-muted-foreground sm:pr-12 md:w-40 lg:w-64 bg-transparent"
            >
              <Search className="mr-2 h-4 w-4" />
              <span className="hidden lg:inline-flex">Rechercher...</span>
              <span className="inline-flex lg:hidden">Rechercher...</span>
              <kbd className="pointer-events-none absolute right-1.5 top-2 hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex">
                <span className="text-xs">⌘</span>K
              </kbd>
            </Button>
          </div>

          {/* Actions utilisateur */}
          <div className="flex items-center space-x-2">
            {/* Notifications */}
            <Button variant="ghost" size="sm" className="relative">
              <Bell className="h-4 w-4" />
              <div className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-red-500"></div>
            </Button>

            {/* Menu utilisateur */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                  <Avatar className="h-8 w-8">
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
                <div className="flex items-center justify-start gap-2 p-2">
                  <div className="flex flex-col space-y-1 leading-none">
                    <p className="font-medium">{user.name}</p>
                    <p className="w-[200px] truncate text-sm text-muted-foreground">{user.email}</p>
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
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Déconnexion</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Menu mobile */}
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  className="mr-2 px-0 text-base hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 md:hidden"
                >
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="pr-0">
                <SheetHeader>
                  <SheetTitle className="flex items-center space-x-2">
                    <div className="h-6 w-6 rounded bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                      <FileText className="h-4 w-4 text-white" />
                    </div>
                    <span>LuvviX Courrier</span>
                  </SheetTitle>
                  <SheetDescription>Gestion électronique de correspondance</SheetDescription>
                </SheetHeader>
                <div className="my-4 h-[calc(100vh-8rem)] pb-10 pl-6">
                  <div className="flex flex-col space-y-2">
                    {allItems.map((item) => (
                      <Link key={item.href} href={item.href} onClick={() => setIsMobileMenuOpen(false)}>
                        <Button variant={isActive(item.href) ? "default" : "ghost"} className="w-full justify-start">
                          <item.icon className="mr-2 h-4 w-4" />
                          {item.name}
                          {item.badge && (
                            <Badge className="ml-auto h-5 w-5 rounded-full p-0 text-xs" variant="destructive">
                              {item.badge}
                            </Badge>
                          )}
                        </Button>
                      </Link>
                    ))}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  )
}
