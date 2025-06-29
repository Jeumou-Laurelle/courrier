"use client"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Mail, Send, Archive, FileSignature, TrendingUp, Clock, Scan, Plus, Workflow, FolderOpen } from "lucide-react"

export default function Dashboard() {
  const stats = [
    {
      title: "Courrier entrant",
      value: "24",
      change: "+12%",
      trend: "up",
      icon: Mail,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
      href: "/courrier-entrant",
    },
    {
      title: "Courrier sortant",
      value: "18",
      change: "+8%",
      trend: "up",
      icon: Send,
      color: "text-green-600",
      bgColor: "bg-green-100",
      href: "/courrier-sortant",
    },
    {
      title: "En attente signature",
      value: "8",
      change: "-5%",
      trend: "down",
      icon: FileSignature,
      color: "text-amber-600",
      bgColor: "bg-amber-100",
      href: "/signature-electronique",
    },
    {
      title: "Documents archivés",
      value: "1,247",
      change: "+23%",
      trend: "up",
      icon: Archive,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
      href: "/archives",
    },
  ]

  const recentActivity = [
    {
      id: 1,
      type: "courrier",
      title: "Facture n°2024-001234 reçue",
      user: "Marie Dubois",
      time: "Il y a 2 heures",
      status: "nouveau",
    },
    {
      id: 2,
      type: "signature",
      title: "Contrat ABC Corp signé",
      user: "Pierre Durand",
      time: "Il y a 3 heures",
      status: "terminé",
    },
    {
      id: 3,
      type: "parapheur",
      title: "Note de service en attente",
      user: "Sophie Leroy",
      time: "Il y a 4 heures",
      status: "en_attente",
    },
  ]

  const workflowStats = [
    { name: "Documents traités", value: 156, total: 200, color: "bg-blue-600" },
    { name: "Signatures complètes", value: 89, total: 100, color: "bg-green-600" },
    { name: "Archives organisées", value: 234, total: 250, color: "bg-purple-600" },
  ]

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Tableau de bord</h1>
          <p className="text-slate-600">Vue d'ensemble de votre système de gestion documentaire</p>
        </div>
        <div className="flex items-center space-x-3">
          <Link href="/ged">
            <Button variant="outline">
              <FolderOpen className="mr-2 h-4 w-4" />
              Accéder à la GED
            </Button>
          </Link>
          <Link href="/parapheur">
            <Button variant="outline">
              <Workflow className="mr-2 h-4 w-4" />
              Parapheur électronique
            </Button>
          </Link>
          <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
            <Plus className="mr-2 h-4 w-4" />
            Nouveau document
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Link key={stat.title} href={stat.href}>
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-0 shadow-md bg-white/80 backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-slate-600">{stat.title}</CardTitle>
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`h-4 w-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
                <div className="flex items-center space-x-1 text-xs">
                  <TrendingUp className={`h-3 w-3 ${stat.trend === "up" ? "text-green-600" : "text-red-600"}`} />
                  <span className={stat.trend === "up" ? "text-green-600" : "text-red-600"}>{stat.change}</span>
                  <span className="text-slate-600">ce mois</span>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Clock className="h-5 w-5" />
                <span>Activité récente</span>
              </CardTitle>
              <CardDescription>Dernières actions sur vos documents</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-center space-x-4 p-3 rounded-lg hover:bg-slate-50">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback>
                      {activity.user
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-slate-900 truncate">{activity.title}</p>
                    <div className="flex items-center space-x-2 text-sm text-slate-600">
                      <span>{activity.user}</span>
                      <span>•</span>
                      <span>{activity.time}</span>
                    </div>
                  </div>
                  <Badge
                    variant="outline"
                    className={
                      activity.status === "nouveau"
                        ? "bg-blue-100 text-blue-800"
                        : activity.status === "terminé"
                          ? "bg-green-100 text-green-800"
                          : "bg-amber-100 text-amber-800"
                    }
                  >
                    {activity.status === "nouveau"
                      ? "Nouveau"
                      : activity.status === "terminé"
                        ? "Terminé"
                        : "En attente"}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions & Stats */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Actions rapides</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full justify-start bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800">
                <Scan className="mr-2 h-4 w-4" />
                Scanner un document
              </Button>
              <Link href="/courrier-entrant" className="block">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Mail className="mr-2 h-4 w-4" />
                  Traiter courrier entrant
                </Button>
              </Link>
              <Link href="/signature-electronique" className="block">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <FileSignature className="mr-2 h-4 w-4" />
                  Signer un document
                </Button>
              </Link>
              <Link href="/parapheur" className="block">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Workflow className="mr-2 h-4 w-4" />
                  Consulter parapheur
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Workflow Progress */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Progression des workflows</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {workflowStats.map((item) => (
                <div key={item.name} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">{item.name}</span>
                    <span className="font-medium">
                      {item.value}/{item.total}
                    </span>
                  </div>
                  <Progress value={(item.value / item.total) * 100} className="h-2" />
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
