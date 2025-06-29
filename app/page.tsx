"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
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
  FileText,
  Users,
  Clock,
  CheckCircle,
  AlertCircle,
  Search,
  Filter,
  Plus,
  Download,
  Upload,
  Archive,
  Settings,
  Bell,
  User,
  BarChart3,
  Calendar,
  Zap,
  TrendingUp,
  Shield,
  Eye,
  MessageSquare,
  KeyIcon as SignatureIcon,
  Share2,
  ChevronDown,
  MoreHorizontal,
  Printer,
  UserCheck,
  Lock,
  Workflow,
} from "lucide-react"

export default function Dashboard() {
  const [searchQuery, setSearchQuery] = useState("")
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const stats = [
    {
      title: "Courriers en attente",
      value: "24",
      change: "+12%",
      icon: Clock,
      color: "text-amber-600",
      bgColor: "bg-amber-50",
      trend: "up",
    },
    {
      title: "Traités aujourd'hui",
      value: "156",
      change: "+8%",
      icon: CheckCircle,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
      trend: "up",
    },
    {
      title: "En retard",
      value: "3",
      change: "-25%",
      icon: AlertCircle,
      color: "text-red-600",
      bgColor: "bg-red-50",
      trend: "down",
    },
    {
      title: "Total documents",
      value: "12,847",
      change: "+15%",
      icon: FileText,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      trend: "up",
    },
  ]

  const recentMails = [
    {
      id: 1,
      subject: "Demande de remboursement - Client ABC Corp",
      sender: "client.abc@email.com",
      senderName: "Marie Dubois",
      date: "2024-12-29",
      time: "14:32",
      priority: "Haute",
      status: "En attente",
      category: "Réclamation",
      hasAttachments: true,
      isConfidential: false,
      assignedTo: "Jean Martin",
      dueDate: "2024-12-30",
      progress: 25,
    },
    {
      id: 2,
      subject: "Facture n°2024-001234 - Prestation consulting",
      sender: "comptabilite@fournisseur.com",
      senderName: "Service Comptabilité",
      date: "2024-12-29",
      time: "13:15",
      priority: "Normale",
      status: "En cours",
      category: "Facture",
      hasAttachments: true,
      isConfidential: false,
      assignedTo: "Sophie Leroy",
      dueDate: "2025-01-05",
      progress: 60,
    },
    {
      id: 3,
      subject: "Contrat de partenariat - Révision clauses",
      sender: "juridique@partenaire.com",
      senderName: "Cabinet Juridique",
      date: "2024-12-28",
      time: "16:45",
      priority: "Haute",
      status: "Validé",
      category: "Contrat",
      hasAttachments: true,
      isConfidential: true,
      assignedTo: "Pierre Durand",
      dueDate: "2024-12-28",
      progress: 100,
    },
  ]

  const quickActions = [
    { name: "Nouveau courrier", icon: Plus, color: "bg-blue-600 hover:bg-blue-700" },
    { name: "Scanner document", icon: Upload, color: "bg-emerald-600 hover:bg-emerald-700" },
    { name: "Signature électronique", icon: SignatureIcon, color: "bg-purple-600 hover:bg-purple-700" },
    { name: "Recherche avancée", icon: Search, color: "bg-orange-600 hover:bg-orange-700" },
  ]

  const workflowStats = [
    { name: "Réception", count: 45, color: "bg-blue-500" },
    { name: "Traitement", count: 32, color: "bg-yellow-500" },
    { name: "Validation", count: 18, color: "bg-purple-500" },
    { name: "Archivage", count: 156, color: "bg-green-500" },
  ]

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "Haute":
        return "bg-red-100 text-red-800 border-red-200"
      case "Normale":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "Basse":
        return "bg-gray-100 text-gray-800 border-gray-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "En attente":
        return "bg-amber-100 text-amber-800 border-amber-200"
      case "En cours":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "Validé":
        return "bg-emerald-100 text-emerald-800 border-emerald-200"
      case "Rejeté":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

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
                <h1 className="text-2xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                  LuvviX Courrier
                </h1>
                <p className="text-sm text-slate-500">Gestion Électronique Avancée</p>
              </div>
            </div>
            <div className="hidden lg:flex items-center space-x-1 bg-slate-100 rounded-full p-1">
              <Button variant="ghost" size="sm" className="rounded-full bg-white shadow-sm">
                <BarChart3 className="h-4 w-4 mr-2" />
                Dashboard
              </Button>
              <Button variant="ghost" size="sm" className="rounded-full">
                <Workflow className="h-4 w-4 mr-2" />
                Workflow
              </Button>
              <Button variant="ghost" size="sm" className="rounded-full">
                <Archive className="h-4 w-4 mr-2" />
                Archives
              </Button>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="relative">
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
        <aside className="w-72 bg-white/50 backdrop-blur-sm border-r border-slate-200/60 min-h-screen">
          <div className="p-6">
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider">Actions Rapides</h3>
                <Button variant="ghost" size="sm">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {quickActions.map((action, index) => (
                  <Button
                    key={index}
                    className={`${action.color} text-white h-auto p-3 flex flex-col items-center space-y-2`}
                  >
                    <action.icon className="h-5 w-5" />
                    <span className="text-xs font-medium">{action.name}</span>
                  </Button>
                ))}
              </div>
            </div>

            <nav className="space-y-2">
              <div className="mb-4">
                <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-3">Navigation</h3>
              </div>

              {[
                { name: "Tableau de bord", icon: BarChart3, active: true, count: null },
                { name: "Courrier entrant", icon: Mail, active: false, count: 24 },
                { name: "Courrier sortant", icon: Upload, active: false, count: 8 },
                { name: "Documents", icon: FileText, active: false, count: 156 },
                { name: "Workflow", icon: Workflow, active: false, count: 12 },
                { name: "Signatures", icon: SignatureIcon, active: false, count: 5 },
                { name: "Archives", icon: Archive, active: false, count: null },
                { name: "Utilisateurs", icon: Users, active: false, count: null },
                { name: "Statistiques", icon: TrendingUp, active: false, count: null },
                { name: "Administration", icon: Settings, active: false, count: null },
              ].map((item, index) => (
                <Button
                  key={index}
                  variant={item.active ? "default" : "ghost"}
                  className={`w-full justify-between h-11 ${
                    item.active
                      ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                      : "hover:bg-slate-100"
                  }`}
                >
                  <div className="flex items-center">
                    <item.icon className="mr-3 h-4 w-4" />
                    <span className="font-medium">{item.name}</span>
                  </div>
                  {item.count && (
                    <Badge variant={item.active ? "secondary" : "outline"} className="ml-auto">
                      {item.count}
                    </Badge>
                  )}
                </Button>
              ))}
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

        {/* Main Content */}
        <main className="flex-1 p-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-2">Bonjour, Admin 👋</h2>
                <p className="text-slate-600">
                  Voici un aperçu de votre activité aujourd'hui -{" "}
                  {currentTime.toLocaleDateString("fr-FR", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg">
                  <Plus className="mr-2 h-4 w-4" />
                  Nouveau courrier
                </Button>
                <Button variant="outline" className="border-slate-200 bg-transparent">
                  <Download className="mr-2 h-4 w-4" />
                  Exporter
                </Button>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <Card
                key={index}
                className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300"
              >
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-slate-600">{stat.title}</CardTitle>
                  <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                    <stat.icon className={`h-4 w-4 ${stat.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-slate-900 mb-1">{stat.value}</div>
                  <div className="flex items-center space-x-2">
                    <span
                      className={`text-xs font-medium ${stat.trend === "up" ? "text-emerald-600" : "text-red-600"}`}
                    >
                      {stat.change}
                    </span>
                    <span className="text-xs text-slate-500">vs mois dernier</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Main Content Tabs */}
          <Tabs defaultValue="recent" className="space-y-6">
            <div className="flex items-center justify-between">
              <TabsList className="bg-slate-100 p-1">
                <TabsTrigger value="recent" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
                  Courriers récents
                </TabsTrigger>
                <TabsTrigger value="pending" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
                  En attente
                </TabsTrigger>
                <TabsTrigger value="workflow" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
                  Workflow
                </TabsTrigger>
                <TabsTrigger value="analytics" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
                  Analytiques
                </TabsTrigger>
              </TabsList>

              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  <Filter className="mr-2 h-4 w-4" />
                  Filtres
                </Button>
                <Button variant="outline" size="sm">
                  <Calendar className="mr-2 h-4 w-4" />
                  Période
                </Button>
              </div>
            </div>

            <TabsContent value="recent" className="space-y-6">
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-xl font-semibold text-slate-900">Courriers récents</CardTitle>
                      <CardDescription className="text-slate-600">
                        Derniers documents reçus et en cours de traitement
                      </CardDescription>
                    </div>
                    <Button variant="outline" size="sm">
                      <Eye className="mr-2 h-4 w-4" />
                      Voir tout
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="space-y-0">
                    {recentMails.map((mail, index) => (
                      <div
                        key={mail.id}
                        className={`p-6 hover:bg-slate-50 transition-colors cursor-pointer ${
                          index !== recentMails.length - 1 ? "border-b border-slate-100" : ""
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center space-x-3 mb-3">
                              <h3 className="font-semibold text-slate-900 truncate">{mail.subject}</h3>
                              <div className="flex items-center space-x-2">
                                <Badge variant="outline" className={getPriorityColor(mail.priority)}>
                                  {mail.priority}
                                </Badge>
                                <Badge variant="outline" className={getStatusColor(mail.status)}>
                                  {mail.status}
                                </Badge>
                                {mail.isConfidential && (
                                  <Badge variant="outline" className="bg-purple-100 text-purple-800 border-purple-200">
                                    <Lock className="mr-1 h-3 w-3" />
                                    Confidentiel
                                  </Badge>
                                )}
                                {mail.hasAttachments && (
                                  <Badge variant="outline" className="bg-slate-100 text-slate-800">
                                    <FileText className="mr-1 h-3 w-3" />
                                    Pièces jointes
                                  </Badge>
                                )}
                              </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-slate-600 mb-4">
                              <div className="flex items-center space-x-2">
                                <User className="h-4 w-4" />
                                <span>De: {mail.senderName}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Calendar className="h-4 w-4" />
                                <span>
                                  {mail.date} à {mail.time}
                                </span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <UserCheck className="h-4 w-4" />
                                <span>Assigné à: {mail.assignedTo}</span>
                              </div>
                            </div>

                            <div className="flex items-center space-x-4 mb-3">
                              <div className="flex-1">
                                <div className="flex items-center justify-between text-sm mb-1">
                                  <span className="text-slate-600">Progression</span>
                                  <span className="font-medium text-slate-900">{mail.progress}%</span>
                                </div>
                                <Progress value={mail.progress} className="h-2" />
                              </div>
                              <div className="text-sm text-slate-600">Échéance: {mail.dueDate}</div>
                            </div>
                          </div>

                          <div className="flex items-center space-x-2 ml-4">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <MessageSquare className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Share2 className="h-4 w-4" />
                            </Button>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem>
                                  <SignatureIcon className="mr-2 h-4 w-4" />
                                  Signer
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <Printer className="mr-2 h-4 w-4" />
                                  Imprimer
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <Archive className="mr-2 h-4 w-4" />
                                  Archiver
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="text-red-600">
                                  <AlertCircle className="mr-2 h-4 w-4" />
                                  Signaler
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="pending">
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Courriers en attente de traitement</CardTitle>
                  <CardDescription>Documents nécessitant une action urgente</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12">
                    <Clock className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">Aucun courrier en attente</h3>
                    <p className="text-slate-600">Tous les courriers sont actuellement en cours de traitement.</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="workflow">
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Gestion des Workflows</CardTitle>
                  <CardDescription>Suivi des processus de traitement automatisés</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {workflowStats.map((stat, index) => (
                      <div key={index} className="p-4 bg-slate-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className={`w-3 h-3 rounded-full ${stat.color}`}></div>
                          <div>
                            <p className="font-semibold text-slate-900">{stat.count}</p>
                            <p className="text-sm text-slate-600">{stat.name}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="analytics">
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Analytiques et Rapports</CardTitle>
                  <CardDescription>Statistiques détaillées et indicateurs de performance</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12">
                    <BarChart3 className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">Rapports en cours de génération</h3>
                    <p className="text-slate-600">Les statistiques détaillées seront disponibles prochainement.</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  )
}
