"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Area,
  AreaChart,
} from "recharts"
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Calendar,
  RefreshCw,
  Mail,
  Clock,
  CheckCircle,
  AlertTriangle,
} from "lucide-react"

interface StatisticsData {
  period: string
  totalDocuments: number
  incomingMails: number
  outgoingMails: number
  pendingDocuments: number
  processingDocuments: number
  completedDocuments: number
  archivedDocuments: number
  urgentDocuments: number
  overdueDocuments: number
  averageProcessingTime: number
  userActivity: Array<{
    user: string
    documents: number
    avgTime: number
  }>
  categoryDistribution: Array<{
    category: string
    count: number
    percentage: number
  }>
  monthlyTrend: Array<{
    month: string
    incoming: number
    outgoing: number
    completed: number
  }>
}

interface AdvancedStatisticsProps {
  onExport: (format: "pdf" | "excel" | "csv") => void
  onRefresh: () => void
}

export function AdvancedStatistics({ onExport, onRefresh }: AdvancedStatisticsProps) {
  const [selectedPeriod, setSelectedPeriod] = useState("month")
  const [selectedTab, setSelectedTab] = useState("overview")
  const [isLoading, setIsLoading] = useState(false)
  const [data, setData] = useState<StatisticsData | null>(null)

  // Données de démonstration
  const mockData: StatisticsData = {
    period: "Décembre 2024",
    totalDocuments: 1247,
    incomingMails: 856,
    outgoingMails: 391,
    pendingDocuments: 23,
    processingDocuments: 45,
    completedDocuments: 1179,
    archivedDocuments: 892,
    urgentDocuments: 12,
    overdueDocuments: 8,
    averageProcessingTime: 2.4,
    userActivity: [
      { user: "Marie Dubois", documents: 156, avgTime: 1.8 },
      { user: "Jean Martin", documents: 134, avgTime: 2.1 },
      { user: "Sophie Laurent", documents: 98, avgTime: 2.8 },
      { user: "Pierre Durand", documents: 87, avgTime: 1.5 },
      { user: "Claire Moreau", documents: 76, avgTime: 3.2 },
    ],
    categoryDistribution: [
      { category: "Factures", count: 345, percentage: 27.7 },
      { category: "Contrats", count: 234, percentage: 18.8 },
      { category: "Correspondance", count: 198, percentage: 15.9 },
      { category: "RH", count: 156, percentage: 12.5 },
      { category: "Juridique", count: 123, percentage: 9.9 },
      { category: "Autres", count: 191, percentage: 15.3 },
    ],
    monthlyTrend: [
      { month: "Juil", incoming: 234, outgoing: 156, completed: 298 },
      { month: "Août", incoming: 267, outgoing: 178, completed: 321 },
      { month: "Sept", incoming: 298, outgoing: 203, completed: 356 },
      { month: "Oct", incoming: 312, outgoing: 234, completed: 398 },
      { month: "Nov", incoming: 345, outgoing: 267, completed: 423 },
      { month: "Déc", incoming: 856, outgoing: 391, completed: 1179 },
    ],
  }

  useEffect(() => {
    loadStatistics()
  }, [selectedPeriod])

  const loadStatistics = async () => {
    setIsLoading(true)
    // Simulation du chargement des données
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setData(mockData)
    setIsLoading(false)
  }

  const handleRefresh = () => {
    onRefresh()
    loadStatistics()
  }

  const COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6", "#06B6D4"]

  const getEfficiencyColor = (value: number) => {
    if (value >= 90) return "text-green-600"
    if (value >= 70) return "text-yellow-600"
    return "text-red-600"
  }

  const calculateEfficiency = () => {
    if (!data) return 0
    const total = data.totalDocuments
    const completed = data.completedDocuments
    return Math.round((completed / total) * 100)
  }

  if (isLoading || !data) {
    return (
      <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
        <CardContent className="p-8">
          <div className="flex items-center justify-center space-x-2">
            <RefreshCw className="h-6 w-6 animate-spin text-blue-600" />
            <span>Chargement des statistiques...</span>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header avec contrôles */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Statistiques Avancées</h2>
          <p className="text-gray-600">Analyse détaillée de l'activité - {data.period}</p>
        </div>
        <div className="flex items-center space-x-3">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="day">Aujourd'hui</SelectItem>
              <SelectItem value="week">Cette semaine</SelectItem>
              <SelectItem value="month">Ce mois</SelectItem>
              <SelectItem value="quarter">Ce trimestre</SelectItem>
              <SelectItem value="year">Cette année</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={handleRefresh}>
            <RefreshCw className="mr-2 h-4 w-4" />
            Actualiser
          </Button>
          <Select onValueChange={(value: "pdf" | "excel" | "csv") => onExport(value)}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Exporter" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="pdf">PDF</SelectItem>
              <SelectItem value="excel">Excel</SelectItem>
              <SelectItem value="csv">CSV</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-indigo-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Total Documents</p>
                <p className="text-3xl font-bold text-slate-900">{data.totalDocuments.toLocaleString()}</p>
                <div className="flex items-center space-x-1 mt-1">
                  <TrendingUp className="h-4 w-4 text-green-600" />
                  <span className="text-sm text-green-600">+12% vs mois dernier</span>
                </div>
              </div>
              <Mail className="h-12 w-12 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-green-50 to-emerald-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Efficacité</p>
                <p className="text-3xl font-bold text-slate-900">{calculateEfficiency()}%</p>
                <div className="flex items-center space-x-1 mt-1">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm text-green-600">Excellent</span>
                </div>
              </div>
              <BarChart3 className="h-12 w-12 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-amber-50 to-orange-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">En Retard</p>
                <p className="text-3xl font-bold text-slate-900">{data.overdueDocuments}</p>
                <div className="flex items-center space-x-1 mt-1">
                  <AlertTriangle className="h-4 w-4 text-amber-600" />
                  <span className="text-sm text-amber-600">Attention requise</span>
                </div>
              </div>
              <Clock className="h-12 w-12 text-amber-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-50 to-violet-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Temps Moyen</p>
                <p className="text-3xl font-bold text-slate-900">{data.averageProcessingTime}j</p>
                <div className="flex items-center space-x-1 mt-1">
                  <TrendingDown className="h-4 w-4 text-green-600" />
                  <span className="text-sm text-green-600">-0.3j vs mois dernier</span>
                </div>
              </div>
              <Calendar className="h-12 w-12 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Onglets de statistiques */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Vue d'ensemble</TabsTrigger>
          <TabsTrigger value="trends">Tendances</TabsTrigger>
          <TabsTrigger value="users">Utilisateurs</TabsTrigger>
          <TabsTrigger value="categories">Catégories</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Répartition par statut */}
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Répartition par Statut</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">En attente</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={(data.pendingDocuments / data.totalDocuments) * 100} className="w-24 h-2" />
                      <span className="text-sm font-medium">{data.pendingDocuments}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">En traitement</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={(data.processingDocuments / data.totalDocuments) * 100} className="w-24 h-2" />
                      <span className="text-sm font-medium">{data.processingDocuments}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Terminés</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={(data.completedDocuments / data.totalDocuments) * 100} className="w-24 h-2" />
                      <span className="text-sm font-medium">{data.completedDocuments}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Archivés</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={(data.archivedDocuments / data.totalDocuments) * 100} className="w-24 h-2" />
                      <span className="text-sm font-medium">{data.archivedDocuments}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Graphique en secteurs */}
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Distribution Entrant/Sortant</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={[
                        { name: "Entrant", value: data.incomingMails, color: "#3B82F6" },
                        { name: "Sortant", value: data.outgoingMails, color: "#10B981" },
                      ]}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={80}
                      dataKey="value"
                    >
                      <Cell fill="#3B82F6" />
                      <Cell fill="#10B981" />
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex justify-center space-x-4 mt-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="text-sm">Entrant ({data.incomingMails})</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Sortant ({data.outgoingMails})</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Évolution Mensuelle</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={data.monthlyTrend}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Area type="monotone" dataKey="incoming" stackId="1" stroke="#3B82F6" fill="#3B82F6" />
                  <Area type="monotone" dataKey="outgoing" stackId="1" stroke="#10B981" fill="#10B981" />
                  <Area type="monotone" dataKey="completed" stackId="1" stroke="#F59E0B" fill="#F59E0B" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users" className="space-y-6">
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Activité par Utilisateur</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {data.userActivity.map((user, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
                        {user.user
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <div>
                        <p className="font-medium">{user.user}</p>
                        <p className="text-sm text-gray-600">{user.documents} documents traités</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{user.avgTime}j</p>
                      <p className="text-sm text-gray-600">temps moyen</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="categories" className="space-y-6">
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Répartition par Catégorie</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data.categoryDistribution}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="category" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#3B82F6" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
