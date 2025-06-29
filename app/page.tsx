"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import {
  Mail,
  Send,
  Archive,
  FileSignature,
  TrendingUp,
  TrendingDown,
  Clock,
  Activity,
  Plus,
  Eye,
  Download,
} from "lucide-react"

export default function Dashboard() {
  const stats = {
    incomingMails: { total: 1247, today: 23, trend: 12 },
    outgoingMails: { total: 856, today: 15, trend: -5 },
    signatures: { pending: 12, completed: 156, trend: 8 },
    archives: { total: 12847, size: "2.4 TB", trend: 3 },
  }

  const monthlyData = [
    { month: "Jan", entrant: 980, sortant: 720, signatures: 145 },
    { month: "Fév", entrant: 1120, sortant: 890, signatures: 167 },
    { month: "Mar", entrant: 1050, sortant: 780, signatures: 134 },
    { month: "Avr", entrant: 1180, sortant: 920, signatures: 189 },
    { month: "Mai", entrant: 1340, sortant: 1050, signatures: 201 },
    { month: "Juin", entrant: 1290, sortant: 980, signatures: 178 },
    { month: "Juil", entrant: 1150, sortant: 850, signatures: 156 },
    { month: "Août", entrant: 980, sortant: 720, signatures: 134 },
    { month: "Sep", entrant: 1220, sortant: 890, signatures: 167 },
    { month: "Oct", entrant: 1380, sortant: 1020, signatures: 198 },
    { month: "Nov", entrant: 1450, sortant: 1150, signatures: 223 },
    { month: "Déc", entrant: 1247, sortant: 856, signatures: 156 },
  ]

  const categoryData = [
    { name: "Contrats", value: 35, color: "#3b82f6" },
    { name: "Factures", value: 28, color: "#10b981" },
    { name: "RH", value: 18, color: "#f59e0b" },
    { name: "Juridique", value: 12, color: "#ef4444" },
    { name: "Autres", value: 7, color: "#8b5cf6" },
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
    {
      id: 4,
      type: "signature",
      title: "Signature en attente - NDA Client",
      user: "Pierre Durand",
      time: "Il y a 2h",
      status: "pending",
    },
  ]

  const pendingTasks = [
    {
      id: 1,
      title: "Valider 5 courriers entrants",
      priority: "Haute",
      dueDate: "Aujourd'hui",
      assignee: "Sophie Leroy",
    },
    {
      id: 2,
      title: "Signature contrat partenariat",
      priority: "Haute",
      dueDate: "Demain",
      assignee: "Pierre Durand",
    },
    {
      id: 3,
      title: "Archiver documents Q4",
      priority: "Normale",
      dueDate: "Cette semaine",
      assignee: "Jean Martin",
    },
  ]

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "signature":
        return <FileSignature className="h-4 w-4 text-purple-600" />
      case "mail":
        return <Mail className="h-4 w-4 text-blue-600" />
      case "archive":
        return <Archive className="h-4 w-4 text-green-600" />
      default:
        return <Activity className="h-4 w-4 text-slate-600" />
    }
  }

  const getStatusColor = (status: string) => {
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Tableau de bord</h1>
              <p className="text-slate-600">Vue d'ensemble de votre activité courrier</p>
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Rapport
              </Button>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                <Plus className="mr-2 h-4 w-4" />
                Nouveau courrier
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Courrier entrant</CardTitle>
              <Mail className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">{stats.incomingMails.total}</div>
              <div className="flex items-center space-x-2 mt-1">
                <p className="text-xs text-slate-600">+{stats.incomingMails.today} aujourd'hui</p>
                <div className="flex items-center text-xs text-green-600">
                  <TrendingUp className="h-3 w-3 mr-1" />+{stats.incomingMails.trend}%
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Courrier sortant</CardTitle>
              <Send className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">{stats.outgoingMails.total}</div>
              <div className="flex items-center space-x-2 mt-1">
                <p className="text-xs text-slate-600">+{stats.outgoingMails.today} aujourd'hui</p>
                <div className="flex items-center text-xs text-red-600">
                  <TrendingDown className="h-3 w-3 mr-1" />
                  {stats.outgoingMails.trend}%
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Signatures</CardTitle>
              <FileSignature className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">{stats.signatures.pending}</div>
              <div className="flex items-center space-x-2 mt-1">
                <p className="text-xs text-slate-600">En attente</p>
                <div className="flex items-center text-xs text-green-600">
                  <TrendingUp className="h-3 w-3 mr-1" />+{stats.signatures.trend}%
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Archives</CardTitle>
              <Archive className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">{stats.archives.total.toLocaleString()}</div>
              <div className="flex items-center space-x-2 mt-1">
                <p className="text-xs text-slate-600">{stats.archives.size}</p>
                <div className="flex items-center text-xs text-green-600">
                  <TrendingUp className="h-3 w-3 mr-1" />+{stats.archives.trend}%
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Charts */}
          <div className="lg:col-span-2 space-y-8">
            {/* Monthly Activity Chart */}
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Activité mensuelle</CardTitle>
                <CardDescription>Évolution du courrier et des signatures sur l'année</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="entrant" fill="#3b82f6" name="Entrant" />
                    <Bar dataKey="sortant" fill="#10b981" name="Sortant" />
                    <Bar dataKey="signatures" fill="#8b5cf6" name="Signatures" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Category Distribution */}
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Répartition par catégorie</CardTitle>
                <CardDescription>Distribution des documents par type</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-8">
                  <ResponsiveContainer width="50%" height={200}>
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="flex-1 space-y-3">
                    {categoryData.map((item, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                          <span className="text-sm font-medium">{item.name}</span>
                        </div>
                        <span className="text-sm text-slate-600">{item.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Pending Tasks */}
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Clock className="h-5 w-5 text-amber-600" />
                  <span>Tâches en attente</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {pendingTasks.map((task) => (
                  <div key={task.id} className="p-3 border border-slate-200 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-sm">{task.title}</h4>
                      <Badge variant="outline" className={getPriorityColor(task.priority)}>
                        {task.priority}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-xs text-slate-600">
                      <span>{task.assignee}</span>
                      <span>{task.dueDate}</span>
                    </div>
                  </div>
                ))}
                <Button variant="outline" className="w-full bg-transparent">
                  <Eye className="mr-2 h-4 w-4" />
                  Voir toutes les tâches
                </Button>
              </CardContent>
            </Card>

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
                        <Badge className={`text-xs ${getStatusColor(activity.status)}`}>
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
                <Button variant="outline" className="w-full bg-transparent">
                  <Activity className="mr-2 h-4 w-4" />
                  Voir toute l'activité
                </Button>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Actions rapides</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start bg-gradient-to-r from-blue-600 to-blue-700">
                  <Mail className="mr-2 h-4 w-4" />
                  Nouveau courrier entrant
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Send className="mr-2 h-4 w-4" />
                  Créer courrier sortant
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <FileSignature className="mr-2 h-4 w-4" />
                  Demander signature
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Archive className="mr-2 h-4 w-4" />
                  Archiver documents
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
