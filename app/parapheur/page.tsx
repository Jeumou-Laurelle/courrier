"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  User,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Mail,
  Calendar,
  Download,
  Eye,
  Send,
  Plus,
  FileText,
  History,
  Edit,
  Trash2,
  MoreHorizontal,
  ArrowRight,
  Users,
  Timer,
  TrendingUp,
  Workflow,
  MessageSquare,
  Filter,
  Search,
  RefreshCw,
} from "lucide-react"

export default function Parapheur() {
  const [activeTab, setActiveTab] = useState("pending")
  const [selectedCircuit, setSelectedCircuit] = useState<number | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")

  const validationCircuits = [
    {
      id: 1,
      title: "Contrat de partenariat - ABC Corp",
      reference: "CIRC-2024-001234",
      type: "Contrat commercial",
      initiator: "Pierre Durand",
      createdDate: "2024-12-29",
      dueDate: "2024-12-31",
      status: "En cours",
      priority: "Haute",
      currentStep: 2,
      totalSteps: 4,
      progress: 50,
      estimatedCompletion: "2024-12-30",
      steps: [
        {
          id: 1,
          name: "Validation juridique",
          assignee: "Marie Dubois",
          role: "Responsable Juridique",
          status: "completed",
          completedDate: "2024-12-29 14:30",
          duration: "2h 15min",
          comments: "Contrat conforme aux standards juridiques",
        },
        {
          id: 2,
          name: "Validation financière",
          assignee: "Jean Martin",
          role: "Directeur Financier",
          status: "current",
          assignedDate: "2024-12-29 16:45",
          dueDate: "2024-12-30 12:00",
          comments: "",
        },
        {
          id: 3,
          name: "Approbation direction",
          assignee: "Sophie Leroy",
          role: "Directrice Générale",
          status: "pending",
          assignedDate: null,
          dueDate: "2024-12-30 18:00",
          comments: "",
        },
        {
          id: 4,
          name: "Signature finale",
          assignee: "Pierre Durand",
          role: "Directeur Commercial",
          status: "pending",
          assignedDate: null,
          dueDate: "2024-12-31 12:00",
          comments: "",
        },
      ],
      attachments: [
        { name: "Contrat_ABC_v2.pdf", size: "2.4 MB", type: "PDF" },
        { name: "Annexe_financiere.xlsx", size: "1.2 MB", type: "Excel" },
      ],
      workflow: "Séquentiel",
      isUrgent: true,
      tags: ["Contrat", "ABC Corp", "Commercial"],
    },
    {
      id: 2,
      title: "Budget 2025 - Département IT",
      reference: "CIRC-2024-001235",
      type: "Budget",
      initiator: "Thomas Leroy",
      createdDate: "2024-12-28",
      dueDate: "2025-01-05",
      status: "En cours",
      priority: "Normale",
      currentStep: 1,
      totalSteps: 3,
      progress: 33,
      estimatedCompletion: "2025-01-03",
      steps: [
        {
          id: 1,
          name: "Validation RH",
          assignee: "Claire Dubois",
          role: "Directrice RH",
          status: "current",
          assignedDate: "2024-12-28 09:00",
          dueDate: "2024-12-30 17:00",
          comments: "",
        },
        {
          id: 2,
          name: "Validation financière",
          assignee: "Jean Martin",
          role: "Directeur Financier",
          status: "pending",
          assignedDate: null,
          dueDate: "2025-01-02 17:00",
          comments: "",
        },
        {
          id: 3,
          name: "Approbation finale",
          assignee: "Sophie Leroy",
          role: "Directrice Générale",
          status: "pending",
          assignedDate: null,
          dueDate: "2025-01-05 12:00",
          comments: "",
        },
      ],
      attachments: [
        { name: "Budget_IT_2025.xlsx", size: "3.1 MB", type: "Excel" },
        { name: "Justificatifs.pdf", size: "5.2 MB", type: "PDF" },
      ],
      workflow: "Séquentiel",
      isUrgent: false,
      tags: ["Budget", "IT", "2025"],
    },
    {
      id: 3,
      title: "Politique de télétravail",
      reference: "CIRC-2024-001236",
      type: "Politique RH",
      initiator: "Claire Dubois",
      createdDate: "2024-12-27",
      dueDate: "2025-01-10",
      status: "Terminé",
      priority: "Normale",
      currentStep: 3,
      totalSteps: 3,
      progress: 100,
      estimatedCompletion: "2024-12-29",
      steps: [
        {
          id: 1,
          name: "Validation juridique",
          assignee: "Marie Dubois",
          role: "Responsable Juridique",
          status: "completed",
          completedDate: "2024-12-27 16:00",
          duration: "1h 30min",
          comments: "Conforme à la réglementation",
        },
        {
          id: 2,
          name: "Validation syndicale",
          assignee: "Représentants syndicaux",
          role: "Délégués du personnel",
          status: "completed",
          completedDate: "2024-12-28 14:00",
          duration: "4h 15min",
          comments: "Approuvé avec modifications mineures",
        },
        {
          id: 3,
          name: "Approbation direction",
          assignee: "Sophie Leroy",
          role: "Directrice Générale",
          status: "completed",
          completedDate: "2024-12-29 10:00",
          duration: "45min",
          comments: "Approuvé pour mise en application",
        },
      ],
      attachments: [{ name: "Politique_Teletravail_v3.pdf", size: "1.8 MB", type: "PDF" }],
      workflow: "Séquentiel",
      isUrgent: false,
      tags: ["RH", "Télétravail", "Politique"],
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "En cours":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "Terminé":
        return "bg-green-100 text-green-800 border-green-200"
      case "Rejeté":
        return "bg-red-100 text-red-800 border-red-200"
      case "En attente":
        return "bg-amber-100 text-amber-800 border-amber-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getStepStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 border-green-200"
      case "current":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "pending":
        return "bg-gray-100 text-gray-800 border-gray-200"
      case "rejected":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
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

  const getStepIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case "current":
        return <Clock className="h-5 w-5 text-blue-600" />
      case "rejected":
        return <XCircle className="h-5 w-5 text-red-600" />
      default:
        return <div className="h-5 w-5 rounded-full border-2 border-gray-300" />
    }
  }

  const filteredCircuits = validationCircuits.filter((circuit) => {
    const matchesSearch =
      circuit.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      circuit.reference.toLowerCase().includes(searchQuery.toLowerCase()) ||
      circuit.initiator.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = filterStatus === "all" || circuit.status === filterStatus
    return matchesSearch && matchesStatus
  })

  if (selectedCircuit) {
    const circuit = validationCircuits.find((c) => c.id === selectedCircuit)
    if (!circuit) return null

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-4 mb-4">
              <Button variant="outline" onClick={() => setSelectedCircuit(null)} className="bg-transparent">
                <ArrowRight className="mr-2 h-4 w-4 rotate-180" />
                Retour à la liste
              </Button>
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-slate-900">{circuit.title}</h1>
                <p className="text-slate-600">Référence: {circuit.reference}</p>
              </div>
              <div className="flex items-center space-x-2">
                <Badge variant="outline" className={getPriorityColor(circuit.priority)}>
                  {circuit.priority}
                </Badge>
                <Badge variant="outline" className={getStatusColor(circuit.status)}>
                  {circuit.status}
                </Badge>
                {circuit.isUrgent && (
                  <Badge className="bg-red-100 text-red-800 border-red-200">
                    <AlertCircle className="mr-1 h-3 w-3" />
                    Urgent
                  </Badge>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Circuit de validation</CardTitle>
                  <CardDescription>
                    Étape {circuit.currentStep} sur {circuit.totalSteps} • {circuit.progress}% terminé
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-6">
                    <Progress value={circuit.progress} className="h-3" />
                  </div>

                  <div className="space-y-6">
                    {circuit.steps.map((step, index) => (
                      <div key={step.id} className="relative">
                        {index < circuit.steps.length - 1 && (
                          <div className="absolute left-6 top-12 w-0.5 h-16 bg-slate-200"></div>
                        )}

                        <div className="flex items-start space-x-4">
                          <div className="flex-shrink-0 mt-1">{getStepIcon(step.status)}</div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-2">
                              <h3 className="font-semibold text-slate-900">{step.name}</h3>
                              <Badge variant="outline" className={getStepStatusColor(step.status)}>
                                {step.status === "completed"
                                  ? "Terminé"
                                  : step.status === "current"
                                    ? "En cours"
                                    : step.status === "rejected"
                                      ? "Rejeté"
                                      : "En attente"}
                              </Badge>
                            </div>

                            <div className="flex items-center space-x-4 text-sm text-slate-600 mb-3">
                              <div className="flex items-center space-x-2">
                                <Avatar className="h-6 w-6">
                                  <AvatarFallback className="text-xs">
                                    {step.assignee
                                      .split(" ")
                                      .map((n) => n[0])
                                      .join("")}
                                  </AvatarFallback>
                                </Avatar>
                                <span>{step.assignee}</span>
                              </div>
                              <span>•</span>
                              <span>{step.role}</span>
                            </div>

                            {step.status === "completed" && (
                              <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-3">
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-green-800">Terminé le {step.completedDate}</span>
                                  <span className="text-green-600">Durée: {step.duration}</span>
                                </div>
                                {step.comments && <p className="text-green-700 mt-2">{step.comments}</p>}
                              </div>
                            )}

                            {step.status === "current" && (
                              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-3">
                                <div className="flex items-center justify-between text-sm mb-2">
                                  <span className="text-blue-800">Assigné le {step.assignedDate}</span>
                                  <span className="text-blue-600">Échéance: {step.dueDate}</span>
                                </div>
                                <div className="flex space-x-2">
                                  <Button size="sm" className="bg-green-600 hover:bg-green-700">
                                    <CheckCircle className="mr-2 h-4 w-4" />
                                    Approuver
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    className="border-red-200 text-red-600 hover:bg-red-50 bg-transparent"
                                  >
                                    <XCircle className="mr-2 h-4 w-4" />
                                    Rejeter
                                  </Button>
                                  <Button size="sm" variant="outline">
                                    <MessageSquare className="mr-2 h-4 w-4" />
                                    Commenter
                                  </Button>
                                </div>
                              </div>
                            )}

                            {step.status === "pending" && (
                              <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 mb-3">
                                <div className="text-sm text-gray-600">Échéance prévue: {step.dueDate}</div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Comments Section */}
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Commentaires et historique</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex space-x-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>MD</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="font-medium text-slate-900">Marie Dubois</span>
                          <span className="text-sm text-slate-500">il y a 2 heures</span>
                        </div>
                        <p className="text-slate-700">
                          Validation juridique terminée. Le contrat est conforme aux standards de l'entreprise.
                        </p>
                      </div>
                    </div>

                    <div className="flex space-x-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>PD</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="font-medium text-slate-900">Pierre Durand</span>
                          <span className="text-sm text-slate-500">il y a 4 heures</span>
                        </div>
                        <p className="text-slate-700">Circuit de validation initié. Merci de traiter en priorité.</p>
                      </div>
                    </div>

                    <div className="border-t pt-4">
                      <div className="flex space-x-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback>AS</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <Textarea placeholder="Ajouter un commentaire..." className="min-h-[80px]" />
                          <div className="flex justify-end mt-2">
                            <Button size="sm">
                              <Send className="mr-2 h-4 w-4" />
                              Envoyer
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Actions */}
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full justify-start bg-gradient-to-r from-blue-600 to-blue-700">
                    <Eye className="mr-2 h-4 w-4" />
                    Voir le document
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Download className="mr-2 h-4 w-4" />
                    Télécharger
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Mail className="mr-2 h-4 w-4" />
                    Relancer
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Edit className="mr-2 h-4 w-4" />
                    Modifier circuit
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <History className="mr-2 h-4 w-4" />
                    Historique complet
                  </Button>
                </CardContent>
              </Card>

              {/* Document Info */}
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Informations</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Type:</span>
                    <span className="font-medium">{circuit.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Initiateur:</span>
                    <span className="font-medium">{circuit.initiator}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Créé le:</span>
                    <span className="font-medium">{circuit.createdDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Échéance:</span>
                    <span className="font-medium">{circuit.dueDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Workflow:</span>
                    <span className="font-medium">{circuit.workflow}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Fin estimée:</span>
                    <span className="font-medium">{circuit.estimatedCompletion}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Attachments */}
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Pièces jointes</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {circuit.attachments.map((file, index) => (
                    <div key={index} className="flex items-center space-x-3 p-2 border border-slate-200 rounded-lg">
                      <FileText className="h-6 w-6 text-blue-600" />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-slate-900 truncate">{file.name}</p>
                        <p className="text-sm text-slate-600">
                          {file.size} • {file.type}
                        </p>
                      </div>
                      <div className="flex space-x-1">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Tags */}
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Tags</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {circuit.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Parapheur Électronique</h1>
              <p className="text-slate-600">Gestion des circuits de validation et d'approbation</p>
            </div>
            <div className="flex items-center space-x-3">
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700">
                    <Plus className="mr-2 h-4 w-4" />
                    Nouveau circuit
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-3xl">
                  <DialogHeader>
                    <DialogTitle>Créer un nouveau circuit de validation</DialogTitle>
                    <DialogDescription>
                      Configurez un circuit de validation personnalisé pour vos documents
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-6 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Titre du circuit</Label>
                        <Input placeholder="Ex: Validation contrat client..." />
                      </div>
                      <div>
                        <Label>Type de document</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionner..." />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="contrat">Contrat</SelectItem>
                            <SelectItem value="budget">Budget</SelectItem>
                            <SelectItem value="politique">Politique</SelectItem>
                            <SelectItem value="facture">Facture</SelectItem>
                            <SelectItem value="autre">Autre</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Priorité</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionner..." />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="basse">Basse</SelectItem>
                            <SelectItem value="normale">Normale</SelectItem>
                            <SelectItem value="haute">Haute</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>Type de workflow</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionner..." />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="sequentiel">Séquentiel</SelectItem>
                            <SelectItem value="parallele">Parallèle</SelectItem>
                            <SelectItem value="conditionnel">Conditionnel</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label>Date d'échéance</Label>
                      <Input type="date" />
                    </div>

                    <div>
                      <Label>Étapes de validation</Label>
                      <div className="space-y-3 mt-2">
                        <div className="flex space-x-2">
                          <Input placeholder="Nom de l'étape" className="flex-1" />
                          <Select>
                            <SelectTrigger className="w-48">
                              <SelectValue placeholder="Assigné à..." />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="marie">Marie Dubois</SelectItem>
                              <SelectItem value="jean">Jean Martin</SelectItem>
                              <SelectItem value="sophie">Sophie Leroy</SelectItem>
                              <SelectItem value="pierre">Pierre Durand</SelectItem>
                            </SelectContent>
                          </Select>
                          <Button variant="outline" size="sm">
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="urgent" />
                        <Label htmlFor="urgent">Marquer comme urgent</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="notifications" />
                        <Label htmlFor="notifications">Envoyer des notifications automatiques</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="reminders" />
                        <Label htmlFor="reminders">Rappels automatiques</Label>
                      </div>
                    </div>

                    <div className="flex justify-end space-x-2">
                      <Button variant="outline">Annuler</Button>
                      <Button>Créer le circuit</Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>

              <Button variant="outline">
                <Workflow className="mr-2 h-4 w-4" />
                Modèles
              </Button>

              <Button variant="outline">
                <TrendingUp className="mr-2 h-4 w-4" />
                Statistiques
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">En cours</CardTitle>
              <Clock className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">24</div>
              <p className="text-xs text-slate-600 mt-1">Circuits actifs</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Terminés</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">187</div>
              <p className="text-xs text-slate-600 mt-1">Ce mois-ci</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Temps moyen</CardTitle>
              <Timer className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">2.4j</div>
              <p className="text-xs text-slate-600 mt-1">Délai de validation</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Taux d'approbation</CardTitle>
              <TrendingUp className="h-4 w-4 text-emerald-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">94%</div>
              <p className="text-xs text-slate-600 mt-1">+2% vs mois dernier</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-slate-100 p-1">
            <TabsTrigger value="pending" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
              Circuits en cours
            </TabsTrigger>
            <TabsTrigger value="completed" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
              Circuits terminés
            </TabsTrigger>
            <TabsTrigger value="templates" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
              Modèles
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
              Analyses
            </TabsTrigger>
          </TabsList>

          <TabsContent value="pending">
            {/* Filters and Search */}
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm mb-6">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                    <Input
                      placeholder="Rechercher par titre, référence, initiateur..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger className="w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous les statuts</SelectItem>
                      <SelectItem value="En cours">En cours</SelectItem>
                      <SelectItem value="En attente">En attente</SelectItem>
                      <SelectItem value="Terminé">Terminé</SelectItem>
                      <SelectItem value="Rejeté">Rejeté</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline">
                    <Filter className="mr-2 h-4 w-4" />
                    Plus de filtres
                  </Button>
                </div>

                <div className="flex items-center space-x-2 text-sm text-slate-600">
                  <span>{filteredCircuits.length} circuit(s) trouvé(s)</span>
                  {(filterStatus !== "all" || searchQuery) && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setSearchQuery("")
                        setFilterStatus("all")
                      }}
                    >
                      Effacer les filtres
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Circuits List */}
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Circuits de validation</CardTitle>
                <CardDescription>Cliquez sur un circuit pour voir les détails</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <div className="space-y-0">
                  {filteredCircuits.map((circuit, index) => (
                    <div
                      key={circuit.id}
                      className={`p-6 hover:bg-slate-50 transition-colors cursor-pointer ${
                        index !== filteredCircuits.length - 1 ? "border-b border-slate-100" : ""
                      }`}
                      onClick={() => setSelectedCircuit(circuit.id)}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="font-semibold text-slate-900">{circuit.title}</h3>
                            <Badge variant="outline" className={getPriorityColor(circuit.priority)}>
                              {circuit.priority}
                            </Badge>
                            <Badge variant="outline" className={getStatusColor(circuit.status)}>
                              {circuit.status}
                            </Badge>
                            {circuit.isUrgent && (
                              <Badge className="bg-red-100 text-red-800 border-red-200">
                                <AlertCircle className="mr-1 h-3 w-3" />
                                Urgent
                              </Badge>
                            )}
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-slate-600 mb-4">
                            <div className="flex items-center space-x-2">
                              <FileText className="h-4 w-4" />
                              <span>{circuit.type}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <User className="h-4 w-4" />
                              <span>Initié par: {circuit.initiator}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Calendar className="h-4 w-4" />
                              <span>Échéance: {circuit.dueDate}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Users className="h-4 w-4" />
                              <span>{circuit.totalSteps} étapes</span>
                            </div>
                          </div>

                          <div className="mb-4">
                            <div className="flex items-center justify-between text-sm mb-2">
                              <span className="text-slate-600">
                                Progression: Étape {circuit.currentStep} sur {circuit.totalSteps}
                              </span>
                              <span className="font-medium text-slate-900">{circuit.progress}%</span>
                            </div>
                            <Progress value={circuit.progress} className="h-2" />
                          </div>

                          <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-2">
                              <span className="text-sm text-slate-600">Étape actuelle:</span>
                              <span className="text-sm font-medium text-slate-900">
                                {circuit.steps.find((s) => s.status === "current")?.name || "Terminé"}
                              </span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className="text-sm text-slate-600">Assigné à:</span>
                              <span className="text-sm font-medium text-slate-900">
                                {circuit.steps.find((s) => s.status === "current")?.assignee || "N/A"}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center space-x-2 ml-4">
                          <Button variant="ghost" size="sm" onClick={(e) => e.stopPropagation()}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={(e) => e.stopPropagation()}>
                            <Mail className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={(e) => e.stopPropagation()}>
                            <Download className="h-4 w-4" />
                          </Button>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm" onClick={(e) => e.stopPropagation()}>
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                              <DropdownMenuItem>
                                <Edit className="mr-2 h-4 w-4" />
                                Modifier
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <RefreshCw className="mr-2 h-4 w-4" />
                                Relancer
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <History className="mr-2 h-4 w-4" />
                                Historique
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-red-600">
                                <Trash2 className="mr-2 h-4 w-4" />
                                Annuler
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

          <TabsContent value="completed">
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Circuits terminés</CardTitle>
                <CardDescription>Historique des validations terminées</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <CheckCircle className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">Circuits terminés</h3>
                  <p className="text-slate-600">Historique des circuits de validation terminés</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="templates">
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Modèles de circuits</CardTitle>
                <CardDescription>Modèles prédéfinis pour accélérer la création</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Workflow className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">Modèles de circuits</h3>
                  <p className="text-slate-600">Fonctionnalité de modèles à implémenter</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics">
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Analyses et métriques</CardTitle>
                <CardDescription>Statistiques de performance des circuits</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <TrendingUp className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">Analyses avancées</h3>
                  <p className="text-slate-600">Métriques et analyses de performance à implémenter</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
