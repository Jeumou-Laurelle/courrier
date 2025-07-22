"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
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
  Users,
  Clock,
  CheckCircle,
  AlertCircle,
  Plus,
  Download,
  Archive,
  Calendar,
  Eye,
  MessageSquare,
  KeyIcon as SignatureIcon,
  Share2,
  MoreHorizontal,
  Printer,
  UserCheck,
  Lock,
  Workflow,
  Send,
  TrendingUp,
  TrendingDown,
  Activity,
} from "lucide-react"

export default function Dashboard() {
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
      href: "/courrier-entrant",
    },
    {
      title: "Traités aujourd'hui",
      value: "156",
      change: "+8%",
      icon: CheckCircle,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
      trend: "up",
      href: "/courrier-entrant",
    },
    {
      title: "En retard",
      value: "3",
      change: "-25%",
      icon: AlertCircle,
      color: "text-red-600",
      bgColor: "bg-red-50",
      trend: "down",
      href: "/courrier-entrant",
    },
    {
      title: "Total documents",
      value: "12,847",
      change: "+15%",
      icon: FileText,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      trend: "up",
      href: "/archives",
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
    { name: "Nouveau courrier", icon: Plus, color: "bg-blue-600 hover:bg-blue-700", href: "/courrier-entrant" },
    { name: "Courrier sortant", icon: Send, color: "bg-emerald-600 hover:bg-emerald-700", href: "/courrier-sortant" },
    {
      name: "Signature électronique",
      icon: SignatureIcon,
      color: "bg-purple-600 hover:bg-purple-700",
      href: "/signature-electronique",
    },
    { name: "Archives", icon: Archive, color: "bg-orange-600 hover:bg-orange-700", href: "/archives" },
  ]

  const workflowStats = [
    { name: "Réception", count: 45, color: "bg-blue-500" },
    { name: "Traitement", count: 32, color: "bg-yellow-500" },
    { name: "Validation", count: 18, color: "bg-purple-500" },
    { name: "Archivage", count: 156, color: "bg-green-500" },
  ]

  const recentActivities = [
    {
      id: 1,
      type: "signature",
      title: "Contrat ABC Corp signé",
      user: "Marie Dubois",
      time: "Il y a 15 min",
      status: "completed",
    },
    {
      id: 2,
      type: "mail",
      title: "Nouveau courrier entrant",
      user: "Système",
      time: "Il y a 32 min",
      status: "new",
    },
    {
      id: 3,
      type: "archive",
      title: "Documents Q3 archivés",
      user: "Sophie Leroy",
      time: "Il y a 1h",
      status: "completed",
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

  return (
    <div className="p-8">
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
            <Link href="/courrier-entrant">
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg">
                <Plus className="mr-2 h-4 w-4" />
                Nouveau courrier
              </Button>
            </Link>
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
          <Link key={index} href={stat.href}>
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300 cursor-pointer">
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
                    className={`text-xs font-medium flex items-center ${stat.trend === "up" ? "text-emerald-600" : "text-red-600"}`}
                  >
                    {stat.trend === "up" ? (
                      <TrendingUp className="h-3 w-3 mr-1" />
                    ) : (
                      <TrendingDown className="h-3 w-3 mr-1" />
                    )}
                    {stat.change}
                  </span>
                  <span className="text-xs text-slate-500">vs mois dernier</span>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Actions rapides</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickActions.map((action, index) => (
            <Link key={index} href={action.href}>
              <Button className={`${action.color} text-white h-auto p-4 flex flex-col items-center space-y-2 w-full`}>
                <action.icon className="h-6 w-6" />
                <span className="text-sm font-medium text-center">{action.name}</span>
              </Button>
            </Link>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Mails */}
        <div className="lg:col-span-2">
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-xl font-semibold text-slate-900">Courriers récents</CardTitle>
                  <CardDescription className="text-slate-600">
                    Derniers documents reçus et en cours de traitement
                  </CardDescription>
                </div>
                <Link href="/courrier-entrant">
                  <Button variant="outline" size="sm">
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
                              <Users className="h-4 w-4" />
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
                          <Button variant="ghost" size="sm" onClick={(e) => e.preventDefault()}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={(e) => e.preventDefault()}>
                            <MessageSquare className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={(e) => e.preventDefault()}>
                            <Share2 className="h-4 w-4" />
                          </Button>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm" onClick={(e) => e.preventDefault()}>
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
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Recent Activity */}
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
                  <div className="flex-shrink-0 mt-1">{getActivityIcon(activity.type)}</div>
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
              <Link href="/courrier-entrant">
                <Button variant="outline" className="w-full bg-transparent">
                  <Activity className="mr-2 h-4 w-4" />
                  Voir toute l'activité
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Workflow Stats */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Workflow className="h-5 w-5 text-purple-600" />
                <span>Workflow en cours</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {workflowStats.map((stat, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className={`w-3 h-3 rounded-full ${stat.color}`}></div>
                      <span className="text-sm text-slate-700">{stat.name}</span>
                    </div>
                    <span className="text-sm font-semibold text-slate-900">{stat.count}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
