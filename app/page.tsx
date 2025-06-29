"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useAuth } from "@/components/auth-provider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Mail,
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
  Plus,
  Archive,
  Calendar,
  Eye,
  KeyIcon as SignatureIcon,
  UserCheck,
  Lock,
  Send,
  TrendingUp,
  TrendingDown,
  Activity,
  Zap,
  Star,
  Bell,
  Settings,
  LogOut,
  Sparkles,
  Target,
  BarChart3,
} from "lucide-react"

export default function Dashboard() {
  const { user, logout } = useAuth()
  const [currentTime, setCurrentTime] = useState(new Date())
  const [greeting, setGreeting] = useState("")

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const hour = currentTime.getHours()
    if (hour < 12) setGreeting("Bonjour")
    else if (hour < 18) setGreeting("Bon après-midi")
    else setGreeting("Bonsoir")
  }, [currentTime])

  const stats = [
    {
      title: "Courriers en attente",
      value: "24",
      change: "+12%",
      icon: Clock,
      color: "text-amber-600",
      bgColor: "bg-gradient-to-br from-amber-50 to-orange-100",
      trend: "up",
      href: "/courrier-entrant",
      pulse: true,
    },
    {
      title: "Traités aujourd'hui",
      value: "156",
      change: "+8%",
      icon: CheckCircle,
      color: "text-emerald-600",
      bgColor: "bg-gradient-to-br from-emerald-50 to-green-100",
      trend: "up",
      href: "/courrier-entrant",
      pulse: false,
    },
    {
      title: "En retard",
      value: "3",
      change: "-25%",
      icon: AlertCircle,
      color: "text-red-600",
      bgColor: "bg-gradient-to-br from-red-50 to-pink-100",
      trend: "down",
      href: "/courrier-entrant",
      pulse: true,
    },
    {
      title: "Total documents",
      value: "12,847",
      change: "+15%",
      icon: FileText,
      color: "text-blue-600",
      bgColor: "bg-gradient-to-br from-blue-50 to-indigo-100",
      trend: "up",
      href: "/archives",
      pulse: false,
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
      avatar: "MD",
      isUrgent: true,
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
      avatar: "SC",
      isUrgent: false,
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
      avatar: "CJ",
      isUrgent: false,
    },
  ]

  const quickActions = [
    {
      name: "Nouveau courrier",
      icon: Plus,
      color: "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800",
      href: "/courrier-entrant",
      description: "Créer un nouveau courrier",
    },
    {
      name: "Courrier sortant",
      icon: Send,
      color: "bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800",
      href: "/courrier-sortant",
      description: "Gérer les envois",
    },
    {
      name: "Signature électronique",
      icon: SignatureIcon,
      color: "bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800",
      href: "/signature-electronique",
      description: "Signer des documents",
    },
    {
      name: "Archives",
      icon: Archive,
      color: "bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800",
      href: "/archives",
      description: "Consulter les archives",
    },
  ]

  const workflowStats = [
    { name: "Réception", count: 45, color: "bg-blue-500", percentage: 35 },
    { name: "Traitement", count: 32, color: "bg-yellow-500", percentage: 25 },
    { name: "Validation", count: 18, color: "bg-purple-500", percentage: 15 },
    { name: "Archivage", count: 156, color: "bg-green-500", percentage: 25 },
  ]

  const recentActivities = [
    {
      id: 1,
      type: "signature",
      title: "Contrat ABC Corp signé",
      user: "Marie Dubois",
      time: "Il y a 15 min",
      status: "completed",
      avatar: "MD",
    },
    {
      id: 2,
      type: "mail",
      title: "Nouveau courrier entrant",
      user: "Système",
      time: "Il y a 32 min",
      status: "new",
      avatar: "SY",
    },
    {
      id: 3,
      type: "archive",
      title: "Documents Q3 archivés",
      user: "Sophie Leroy",
      time: "Il y a 1h",
      status: "completed",
      avatar: "SL",
    },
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

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "signature":
        return <SignatureIcon className="h-4 w-4 text-purple-600" />
      case "mail":
        return <Mail className="h-4 w-4 text-blue-600" />
      case "archive":
        return <Archive className="h-4 w-4 text-green-600" />
      default:
        return <Activity className="h-4 w-4 text-slate-600" />
    }
  }

  const getStatusActivityColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-amber-100 text-amber-800"
      case "new":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-slate-100 text-slate-800"
    }
  }

  if (!user) return null

  return (
    <div className="p-8 bg-gradient-to-br from-slate-50 via-white to-blue-50/30 min-h-screen">
      {/* Arrière-plan décoratif */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-blue-400/5 to-purple-600/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-emerald-400/5 to-blue-600/5 rounded-full blur-3xl"></div>
      </div>

      {/* Header avec profil utilisateur */}
      <div className="relative mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Avatar className="h-16 w-16 border-4 border-white shadow-lg bg-gradient-to-br from-blue-600 to-purple-600">
                <AvatarFallback className="text-white font-bold text-lg">
                  {user.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-500 rounded-full border-2 border-white flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent mb-1">
                {greeting}, {user.name.split(" ")[0]} ✨
              </h2>
              <div className="flex items-center space-x-3">
                <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                  <Star className="mr-1 h-3 w-3" />
                  {user.role}
                </Badge>
                <p className="text-slate-600">
                  {currentTime.toLocaleDateString("fr-FR", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button variant="outline" className="relative bg-transparent">
              <Bell className="h-4 w-4" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
            </Button>
            <Link href="/courrier-entrant">
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg">
                <Plus className="mr-2 h-4 w-4" />
                Nouveau courrier
              </Button>
            </Link>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon">
                  <Settings className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  Paramètres
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout} className="text-red-600">
                  <LogOut className="mr-2 h-4 w-4" />
                  Déconnexion
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* Stats Cards avec animations */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <Link key={index} href={stat.href}>
            <Card
              className={`border-0 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1 ${stat.bgColor} relative overflow-hidden`}
            >
              {stat.pulse && (
                <div className="absolute top-2 right-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                </div>
              )}
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-slate-700">{stat.title}</CardTitle>
                <div className="p-3 rounded-xl bg-white/60 backdrop-blur-sm shadow-sm">
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-slate-900 mb-2">{stat.value}</div>
                <div className="flex items-center space-x-2">
                  <span
                    className={`text-sm font-medium flex items-center px-2 py-1 rounded-full ${stat.trend === "up" ? "text-emerald-700 bg-emerald-100" : "text-red-700 bg-red-100"}`}
                  >
                    {stat.trend === "up" ? (
                      <TrendingUp className="h-3 w-3 mr-1" />
                    ) : (
                      <TrendingDown className="h-3 w-3 mr-1" />
                    )}
                    {stat.change}
                  </span>
                  <span className="text-sm text-slate-600">vs mois dernier</span>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Quick Actions avec descriptions */}
      <div className="mb-8">
        <div className="flex items-center space-x-2 mb-4">
          <Zap className="h-5 w-5 text-blue-600" />
          <h3 className="text-lg font-semibold text-slate-900">Actions rapides</h3>
          <Sparkles className="h-4 w-4 text-yellow-500" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, index) => (
            <Link key={index} href={action.href}>
              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1 bg-white/80 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className={`${action.color} p-3 rounded-xl shadow-lg`}>
                      <action.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">{action.name}</h4>
                      <p className="text-sm text-slate-600">{action.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Mails avec avatars */}
        <div className="lg:col-span-2">
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Mail className="h-5 w-5 text-blue-600" />
                  <CardTitle className="text-xl font-semibold text-slate-900">Courriers récents</CardTitle>
                </div>
                <Link href="/courrier-entrant">
                  <Button variant="outline" size="sm" className="bg-transparent">
                    <Eye className="mr-2 h-4 w-4" />
                    Voir tout
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="space-y-0">
                {recentMails.map((mail, index) => (
                  <Link key={mail.id} href="/courrier-entrant">
                    <div
                      className={`p-6 hover:bg-slate-50 transition-colors cursor-pointer relative ${
                        index !== recentMails.length - 1 ? "border-b border-slate-100" : ""
                      }`}
                    >
                      {mail.isUrgent && (
                        <div className="absolute top-4 right-4">
                          <Badge className="bg-red-100 text-red-800 animate-pulse">
                            <AlertCircle className="mr-1 h-3 w-3" />
                            Urgent
                          </Badge>
                        </div>
                      )}

                      <div className="flex items-start space-x-4">
                        <Avatar className="h-12 w-12 border-2 border-white shadow-md bg-gradient-to-br from-slate-400 to-slate-600">
                          <AvatarFallback className="text-white font-medium">{mail.avatar}</AvatarFallback>
                        </Avatar>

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
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-slate-600 mb-4">
                            <div className="flex items-center space-x-2">
                              <span className="font-medium">{mail.senderName}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Calendar className="h-4 w-4" />
                              <span>
                                {mail.date} à {mail.time}
                              </span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <UserCheck className="h-4 w-4" />
                              <span>{mail.assignedTo}</span>
                            </div>
                          </div>

                          <div className="flex items-center space-x-4">
                            <div className="flex-1">
                              <div className="flex items-center justify-between text-sm mb-2">
                                <span className="text-slate-600">Progression</span>
                                <span className="font-medium text-slate-900">{mail.progress}%</span>
                              </div>
                              <Progress value={mail.progress} className="h-2" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar améliorée */}
        <div className="space-y-6">
          {/* Recent Activity avec avatars */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Activity className="h-5 w-5 text-blue-600" />
                <span>Activité récente</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3">
                  <Avatar className="h-8 w-8 bg-gradient-to-br from-slate-400 to-slate-600">
                    <AvatarFallback className="text-white text-xs font-medium">{activity.avatar}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-900 truncate">{activity.title}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="text-xs text-slate-600">{activity.user}</span>
                      <Badge className={`text-xs ${getStatusActivityColor(activity.status)}`}>
                        {activity.status === "completed"
                          ? "Terminé"
                          : activity.status === "pending"
                            ? "En attente"
                            : "Nouveau"}
                      </Badge>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Workflow Stats avec graphique circulaire */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BarChart3 className="h-5 w-5 text-purple-600" />
                <span>Workflow en cours</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {workflowStats.map((stat, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className={`w-3 h-3 rounded-full ${stat.color}`}></div>
                        <span className="text-sm text-slate-700">{stat.name}</span>
                      </div>
                      <span className="text-sm font-semibold text-slate-900">{stat.count}</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${stat.color} transition-all duration-500`}
                        style={{ width: `${stat.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Objectifs du jour */}
          <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-indigo-100">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Target className="h-5 w-5 text-blue-600" />
                <span>Objectifs du jour</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-emerald-600" />
                <span className="text-sm text-slate-700">Traiter 20 courriers</span>
                <Badge className="bg-emerald-100 text-emerald-800">18/20</Badge>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-amber-600" />
                <span className="text-sm text-slate-700">Valider 5 contrats</span>
                <Badge className="bg-amber-100 text-amber-800">3/5</Badge>
              </div>
              <div className="flex items-center space-x-3">
                <Archive className="h-5 w-5 text-blue-600" />
                <span className="text-sm text-slate-700">Archiver documents</span>
                <Badge className="bg-blue-100 text-blue-800">En cours</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
