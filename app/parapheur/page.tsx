"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  PenTool,
  Workflow,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Users,
  FileText,
  Calendar,
  Eye,
  Download,
  Share2,
  MoreHorizontal,
  Plus,
  Pause,
  RotateCcw,
  Timer,
  BarChart3,
  TrendingUp,
  Filter,
  Search,
  ArrowRight,
  ArrowDown,
  GitBranch,
} from "lucide-react"

export default function ParapheurPage() {
  const [selectedCircuit, setSelectedCircuit] = useState<number | null>(null)
  const [comment, setComment] = useState("")

  const circuits = [
    {
      id: 1,
      title: "Contrat ABC Corp - Révision 2024",
      type: "Séquentiel",
      status: "En cours",
      priority: "Haute",
      progress: 60,
      currentStep: 2,
      totalSteps: 4,
      createdBy: "Marie Dubois",
      createdAt: "2024-12-28",
      dueDate: "2024-12-30",
      document: "Contrat_ABC_Corp_2024_v2.pdf",
      description: "Révision annuelle du contrat de prestation avec ABC Corp",
      steps: [
        {
          id: 1,
          name: "Révision juridique",
          assignee: "Pierre Durand",
          status: "Approuvé",
          date: "2024-12-28",
          comment: "Clauses conformes",
        },
        {
          id: 2,
          name: "Validation financière",
          assignee: "Sophie Leroy",
          status: "En cours",
          date: null,
          comment: null,
        },
        {
          id: 3,
          name: "Approbation direction",
          assignee: "Jean Martin",
          status: "En attente",
          date: null,
          comment: null,
        },
        { id: 4, name: "Signature finale", assignee: "Marie Dubois", status: "En attente", date: null, comment: null },
      ],
      isUrgent: true,
      attachments: 3,
    },
    {
      id: 2,
      title: "Budget 2025 - Validation départementale",
      type: "Parallèle",
      status: "En cours",
      priority: "Normale",
      progress: 75,
      currentStep: 3,
      totalSteps: 3,
      createdBy: "Jean Martin",
      createdAt: "2024-12-27",
      dueDate: "2025-01-05",
      document: "Budget_2025_Departements.xlsx",
      description: "Validation du budget 2025 par tous les chefs de département",
      steps: [
        {
          id: 1,
          name: "Validation RH",
          assignee: "Anne Petit",
          status: "Approuvé",
          date: "2024-12-28",
          comment: "Budget RH validé",
        },
        {
          id: 2,
          name: "Validation IT",
          assignee: "Marc Dubois",
          status: "Approuvé",
          date: "2024-12-28",
          comment: "Investissements IT approuvés",
        },
        {
          id: 3,
          name: "Validation Marketing",
          assignee: "Julie Moreau",
          status: "En cours",
          date: null,
          comment: null,
        },
      ],
      isUrgent: false,
      attachments: 5,
    },
    {
      id: 3,
      title: "Politique RGPD - Mise à jour",
      type: "Conditionnel",
      status: "Terminé",
      priority: "Basse",
      progress: 100,
      currentStep: 4,
      totalSteps: 4,
      createdBy: "Sophie Leroy",
      createdAt: "2024-12-25",
      dueDate: "2024-12-29",
      document: "Politique_RGPD_v3.docx",
      description: "Mise à jour de la politique RGPD suite aux nouvelles réglementations",
      steps: [
        {
          id: 1,
          name: "Révision juridique",
          assignee: "Pierre Durand",
          status: "Approuvé",
          date: "2024-12-26",
          comment: "Conforme aux nouvelles réglementations",
        },
        {
          id: 2,
          name: "Validation DPO",
          assignee: "Claire Rousseau",
          status: "Approuvé",
          date: "2024-12-27",
          comment: "Politique validée",
        },
        {
          id: 3,
          name: "Approbation RH",
          assignee: "Anne Petit",
          status: "Approuvé",
          date: "2024-12-28",
          comment: "Impact RH évalué",
        },
        {
          id: 4,
          name: "Publication",
          assignee: "Sophie Leroy",
          status: "Terminé",
          date: "2024-12-29",
          comment: "Politique publiée",
        },
      ],
      isUrgent: false,
      attachments: 2,
    },
  ]

  const stats = [
    {
      title: "Circuits actifs",
      value: "12",
      change: "+3",
      icon: Workflow,
      color: "text-blue-600",
      bgColor: "bg-gradient-to-br from-blue-50 to-indigo-100",
    },
    {
      title: "En attente de validation",
      value: "8",
      change: "-2",
      icon: Clock,
      color: "text-amber-600",
      bgColor: "bg-gradient-to-br from-amber-50 to-orange-100",
    },
    {
      title: "Approuvés aujourd'hui",
      value: "15",
      change: "+5",
      icon: CheckCircle,
      color: "text-emerald-600",
      bgColor: "bg-gradient-to-br from-emerald-50 to-green-100",
    },
    {
      title: "Temps moyen",
      value: "2.4j",
      change: "-0.3j",
      icon: Timer,
      color: "text-purple-600",
      bgColor: "bg-gradient-to-br from-purple-50 to-violet-100",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "En cours":
        return "bg-blue-100 text-blue-800"
      case "En attente":
        return "bg-amber-100 text-amber-800"
      case "Approuvé":
        return "bg-emerald-100 text-emerald-800"
      case "Rejeté":
        return "bg-red-100 text-red-800"
      case "Terminé":
        return "bg-slate-100 text-slate-800"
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

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "Séquentiel":
        return <ArrowRight className="h-4 w-4" />
      case "Parallèle":
        return <ArrowDown className="h-4 w-4" />
      case "Conditionnel":
        return <GitBranch className="h-4 w-4" />
      default:
        return <Workflow className="h-4 w-4" />
    }
  }

  const handleApprove = (circuitId: number) => {
    // Logique d'approbation
    console.log("Approuver circuit:", circuitId, "Commentaire:", comment)
    setComment("")
  }

  const handleReject = (circuitId: number) => {
    // Logique de rejet
    console.log("Rejeter circuit:", circuitId, "Commentaire:", comment)
    setComment("")
  }

  return (
    <div className="p-8 bg-gradient-to-br from-slate-50 via-white to-purple-50/30 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
              <PenTool className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                Parapheur Électronique
              </h1>
              <p className="text-slate-600">Circuits de validation et workflows documentaires</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white">
              <Plus className="mr-2 h-4 w-4" />
              Nouveau circuit
            </Button>
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              Filtres
            </Button>
          </div>
        </div>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <Card key={index} className={`border-0 shadow-lg ${stat.bgColor}`}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">{stat.title}</p>
                  <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
                  <p className="text-sm text-emerald-600 flex items-center mt-1">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    {stat.change}
                  </p>
                </div>
                <div className="w-12 h-12 bg-white/60 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-sm">
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Liste des circuits */}
        <div className="lg:col-span-2">
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Workflow className="h-5 w-5 text-purple-600" />
                  <CardTitle>Circuits de validation</CardTitle>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">
                    <Search className="mr-2 h-4 w-4" />
                    Rechercher
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {circuits.map((circuit) => (
                <Card
                  key={circuit.id}
                  className={`border transition-all duration-200 cursor-pointer hover:shadow-md ${
                    selectedCircuit === circuit.id ? "border-purple-200 bg-purple-50" : "border-slate-200"
                  }`}
                  onClick={() => setSelectedCircuit(circuit.id)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="font-semibold text-slate-900">{circuit.title}</h3>
                          {circuit.isUrgent && (
                            <Badge className="bg-red-100 text-red-800 animate-pulse">
                              <AlertCircle className="mr-1 h-3 w-3" />
                              Urgent
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-slate-600 mb-3">{circuit.description}</p>
                        <div className="flex items-center space-x-4 text-sm text-slate-600">
                          <div className="flex items-center space-x-1">
                            {getTypeIcon(circuit.type)}
                            <span>{circuit.type}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <FileText className="h-4 w-4" />
                            <span>{circuit.document}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Calendar className="h-4 w-4" />
                            <span>Échéance: {circuit.dueDate}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline" className={getPriorityColor(circuit.priority)}>
                          {circuit.priority}
                        </Badge>
                        <Badge className={getStatusColor(circuit.status)}>{circuit.status}</Badge>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">
                          Étape {circuit.currentStep} sur {circuit.totalSteps}
                        </span>
                        <span className="font-medium text-slate-900">{circuit.progress}%</span>
                      </div>
                      <Progress value={circuit.progress} className="h-2" />

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm text-slate-600">
                          <div className="flex items-center space-x-1">
                            <Users className="h-4 w-4" />
                            <span>Par {circuit.createdBy}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <FileText className="h-4 w-4" />
                            <span>{circuit.attachments} pièces jointes</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Download className="h-4 w-4" />
                          </Button>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <Share2 className="mr-2 h-4 w-4" />
                                Partager
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Pause className="mr-2 h-4 w-4" />
                                Suspendre
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <RotateCcw className="mr-2 h-4 w-4" />
                                Relancer
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="text-red-600">
                                <XCircle className="mr-2 h-4 w-4" />
                                Annuler
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Détails du circuit sélectionné */}
        <div className="lg:col-span-1">
          {selectedCircuit ? (
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Eye className="h-5 w-5 text-purple-600" />
                  <span>Détails du circuit</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {(() => {
                  const circuit = circuits.find((c) => c.id === selectedCircuit)
                  if (!circuit) return null

                  return (
                    <div className="space-y-6">
                      <div>
                        <h3 className="font-semibold text-slate-900 mb-2">{circuit.title}</h3>
                        <p className="text-sm text-slate-600">{circuit.description}</p>
                      </div>

                      <div className="space-y-4">
                        <h4 className="font-medium text-slate-900">Étapes de validation</h4>
                        {circuit.steps.map((step, index) => (
                          <div key={step.id} className="flex items-start space-x-3">
                            <div className="flex-shrink-0 mt-1">
                              {step.status === "Approuvé" ? (
                                <CheckCircle className="h-5 w-5 text-emerald-600" />
                              ) : step.status === "En cours" ? (
                                <Clock className="h-5 w-5 text-blue-600" />
                              ) : step.status === "Rejeté" ? (
                                <XCircle className="h-5 w-5 text-red-600" />
                              ) : (
                                <div className="h-5 w-5 border-2 border-slate-300 rounded-full"></div>
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between">
                                <p className="text-sm font-medium text-slate-900">{step.name}</p>
                                <Badge className={getStatusColor(step.status)}>{step.status}</Badge>
                              </div>
                              <div className="flex items-center space-x-2 mt-1">
                                <Avatar className="h-6 w-6 bg-gradient-to-br from-slate-400 to-slate-600">
                                  <AvatarFallback className="text-white text-xs">
                                    {step.assignee
                                      .split(" ")
                                      .map((n) => n[0])
                                      .join("")}
                                  </AvatarFallback>
                                </Avatar>
                                <span className="text-xs text-slate-600">{step.assignee}</span>
                              </div>
                              {step.date && <p className="text-xs text-slate-500 mt-1">{step.date}</p>}
                              {step.comment && <p className="text-xs text-slate-600 mt-1 italic">"{step.comment}"</p>}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Actions de validation */}
                      {circuit.status === "En cours" && (
                        <div className="space-y-4 pt-4 border-t border-slate-200">
                          <h4 className="font-medium text-slate-900">Actions</h4>
                          <Textarea
                            placeholder="Ajouter un commentaire..."
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            className="min-h-[80px]"
                          />
                          <div className="flex space-x-2">
                            <Button
                              onClick={() => handleApprove(circuit.id)}
                              className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white"
                            >
                              <CheckCircle className="mr-2 h-4 w-4" />
                              Approuver
                            </Button>
                            <Button
                              onClick={() => handleReject(circuit.id)}
                              variant="outline"
                              className="flex-1 text-red-600 border-red-200 hover:bg-red-50"
                            >
                              <XCircle className="mr-2 h-4 w-4" />
                              Rejeter
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                  )
                })()}
              </CardContent>
            </Card>
          ) : (
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Eye className="h-8 w-8 text-slate-400" />
                </div>
                <h3 className="font-medium text-slate-900 mb-2">Sélectionnez un circuit</h3>
                <p className="text-sm text-slate-600">
                  Cliquez sur un circuit pour voir ses détails et effectuer des actions de validation.
                </p>
              </CardContent>
            </Card>
          )}

          {/* Métriques rapides */}
          <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-50 to-pink-100 mt-6">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BarChart3 className="h-5 w-5 text-purple-600" />
                <span>Métriques</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-700">Taux d'approbation</span>
                <span className="font-semibold text-slate-900">87%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-700">Circuits urgents</span>
                <Badge className="bg-red-100 text-red-800">3</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-700">Délai moyen</span>
                <span className="font-semibold text-slate-900">2.4 jours</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-700">Efficacité</span>
                <div className="flex items-center space-x-2">
                  <Progress value={92} className="w-16 h-2" />
                  <span className="text-sm font-medium">92%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
