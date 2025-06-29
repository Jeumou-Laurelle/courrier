"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Workflow,
  FileText,
  Clock,
  CheckCircle,
  XCircle,
  Calendar,
  Eye,
  Edit,
  Send,
  Plus,
  Search,
  Filter,
  Download,
  Upload,
  Stamp,
  AlertTriangle,
  MessageSquare,
  History,
  ArrowRight,
} from "lucide-react"

export default function ParapheurElectronique() {
  const [selectedDocument, setSelectedDocument] = useState<number | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")

  const documents = [
    {
      id: 1,
      reference: "PAR-2024-001234",
      title: "Note de service - Nouvelle procédure qualité",
      type: "Note de service",
      initiator: "Direction Qualité",
      createdDate: "2024-12-29",
      dueDate: "2024-12-31",
      status: "En cours",
      priority: "Haute",
      currentStep: 2,
      totalSteps: 4,
      workflow: [
        { step: 1, name: "Rédaction", user: "Marie Dubois", status: "completed", date: "2024-12-29 09:00" },
        { step: 2, name: "Validation RH", user: "Pierre Durand", status: "current", date: "En cours" },
        { step: 3, name: "Validation Direction", user: "Sophie Leroy", status: "pending", date: "En attente" },
        { step: 4, name: "Publication", user: "Système", status: "pending", date: "En attente" },
      ],
      comments: [{ user: "Marie Dubois", comment: "Document prêt pour validation", date: "2024-12-29 09:30" }],
      attachments: ["procedure_qualite_v2.pdf", "annexe_formation.docx"],
    },
    {
      id: 2,
      reference: "PAR-2024-001235",
      title: "Demande de budget - Formation personnel",
      type: "Demande budgétaire",
      initiator: "Service Formation",
      createdDate: "2024-12-28",
      dueDate: "2025-01-05",
      status: "En attente",
      priority: "Normale",
      currentStep: 1,
      totalSteps: 3,
      workflow: [
        { step: 1, name: "Validation RH", user: "Pierre Durand", status: "current", date: "En cours" },
        { step: 2, name: "Validation Financière", user: "Jean Martin", status: "pending", date: "En attente" },
        { step: 3, name: "Approbation Direction", user: "Sophie Leroy", status: "pending", date: "En attente" },
      ],
      comments: [],
      attachments: ["budget_formation_2025.xlsx", "devis_organisme.pdf"],
    },
    {
      id: 3,
      reference: "PAR-2024-001236",
      title: "Rapport mensuel - Activité commerciale",
      type: "Rapport",
      initiator: "Service Commercial",
      createdDate: "2024-12-27",
      dueDate: "2024-12-30",
      status: "Terminé",
      priority: "Normale",
      currentStep: 3,
      totalSteps: 3,
      workflow: [
        { step: 1, name: "Rédaction", user: "Commercial", status: "completed", date: "2024-12-27 14:00" },
        { step: 2, name: "Validation Manager", user: "Sophie Leroy", status: "completed", date: "2024-12-28 10:30" },
        { step: 3, name: "Archivage", user: "Système", status: "completed", date: "2024-12-28 11:00" },
      ],
      comments: [{ user: "Sophie Leroy", comment: "Excellent rapport, objectifs atteints", date: "2024-12-28 10:30" }],
      attachments: ["rapport_commercial_dec2024.pdf"],
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "En cours":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "En attente":
        return "bg-amber-100 text-amber-800 border-amber-200"
      case "Terminé":
        return "bg-green-100 text-green-800 border-green-200"
      case "Rejeté":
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
        return <div className="h-5 w-5 rounded-full border-2 border-slate-300" />
    }
  }

  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch =
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.reference.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.initiator.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = filterStatus === "all" || doc.status === filterStatus

    return matchesSearch && matchesStatus
  })

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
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
                <DialogDescription>Définir les étapes et les validateurs pour un nouveau document</DialogDescription>
              </DialogHeader>
              <div className="space-y-6 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Titre du document</Label>
                    <Input placeholder="Titre du document..." />
                  </div>
                  <div>
                    <Label>Type de document</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="note">Note de service</SelectItem>
                        <SelectItem value="budget">Demande budgétaire</SelectItem>
                        <SelectItem value="rapport">Rapport</SelectItem>
                        <SelectItem value="procedure">Procédure</SelectItem>
                        <SelectItem value="autre">Autre</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label>Description</Label>
                  <Textarea placeholder="Description du document et de son objectif..." />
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
                    <Label>Date d'échéance</Label>
                    <Input type="date" />
                  </div>
                </div>
                <div>
                  <Label>Circuit de validation</Label>
                  <div className="space-y-3 mt-2">
                    <div className="flex items-center space-x-2 p-3 border rounded-lg">
                      <div className="flex items-center space-x-2 flex-1">
                        <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm font-medium">1</span>
                        <Select>
                          <SelectTrigger className="flex-1">
                            <SelectValue placeholder="Sélectionner un validateur..." />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pierre">Pierre Durand - RH</SelectItem>
                            <SelectItem value="sophie">Sophie Leroy - Direction</SelectItem>
                            <SelectItem value="jean">Jean Martin - Finance</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <Button variant="outline" size="sm">
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    <Button variant="outline" className="w-full bg-transparent">
                      <Plus className="mr-2 h-4 w-4" />
                      Ajouter une étape
                    </Button>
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
            <Upload className="mr-2 h-4 w-4" />
            Importer document
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">En attente</CardTitle>
            <Clock className="h-4 w-4 text-amber-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">15</div>
            <p className="text-xs text-slate-600 mt-1">Documents à valider</p>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">En cours</CardTitle>
            <Workflow className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">8</div>
            <p className="text-xs text-slate-600 mt-1">Circuits actifs</p>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Terminés</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">142</div>
            <p className="text-xs text-slate-600 mt-1">Ce mois-ci</p>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Délai moyen</CardTitle>
            <Calendar className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">2.3j</div>
            <p className="text-xs text-slate-600 mt-1">Temps de traitement</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="documents" className="space-y-6">
        <TabsList className="bg-slate-100 p-1">
          <TabsTrigger value="documents" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
            Documents en circuit
          </TabsTrigger>
          <TabsTrigger value="templates" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
            Modèles de circuit
          </TabsTrigger>
          <TabsTrigger value="analytics" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
            Analytiques
          </TabsTrigger>
        </TabsList>

        <TabsContent value="documents">
          {/* Filters */}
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
                    <SelectItem value="En attente">En attente</SelectItem>
                    <SelectItem value="En cours">En cours</SelectItem>
                    <SelectItem value="Terminé">Terminé</SelectItem>
                    <SelectItem value="Rejeté">Rejeté</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline">
                  <Filter className="mr-2 h-4 w-4" />
                  Plus de filtres
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Documents Table */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Documents en circulation</CardTitle>
              <CardDescription>Cliquez sur un document pour voir le détail du circuit</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Référence</TableHead>
                    <TableHead>Titre</TableHead>
                    <TableHead>Initiateur</TableHead>
                    <TableHead>Créé le</TableHead>
                    <TableHead>Échéance</TableHead>
                    <TableHead>Statut</TableHead>
                    <TableHead>Progression</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredDocuments.map((doc) => (
                    <TableRow
                      key={doc.id}
                      className="cursor-pointer hover:bg-slate-50"
                      onClick={() => setSelectedDocument(doc.id)}
                    >
                      <TableCell className="font-medium">
                        <div className="flex items-center space-x-2">
                          <span>{doc.reference}</span>
                          {doc.priority === "Haute" && <AlertTriangle className="h-4 w-4 text-red-600" />}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium truncate max-w-xs">{doc.title}</p>
                          <p className="text-sm text-slate-600">{doc.type}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Avatar className="h-6 w-6">
                            <AvatarFallback className="text-xs">
                              {doc.initiator
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-sm">{doc.initiator}</span>
                        </div>
                      </TableCell>
                      <TableCell>{doc.createdDate}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-slate-400" />
                          <span>{doc.dueDate}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={getStatusColor(doc.status)}>
                          {doc.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Progress value={(doc.currentStep / doc.totalSteps) * 100} className="w-16 h-2" />
                          <span className="text-sm text-slate-600">
                            {doc.currentStep}/{doc.totalSteps}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-1">
                          <Button variant="ghost" size="sm" onClick={(e) => e.stopPropagation()}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={(e) => e.stopPropagation()}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={(e) => e.stopPropagation()}>
                            <Send className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="templates">
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Modèles de circuit</CardTitle>
              <CardDescription>Modèles prédéfinis pour accélérer la création de circuits</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <Stamp className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Modèles de circuit</h3>
                <p className="text-slate-600">Fonctionnalité de modèles à implémenter</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics">
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Analytiques des circuits</CardTitle>
              <CardDescription>Statistiques et métriques de performance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <Workflow className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Analytiques</h3>
                <p className="text-slate-600">Tableaux de bord analytiques à implémenter</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Document Detail Modal */}
      {selectedDocument && (
        <Dialog open={!!selectedDocument} onOpenChange={() => setSelectedDocument(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            {(() => {
              const doc = documents.find((d) => d.id === selectedDocument)
              if (!doc) return null

              return (
                <>
                  <DialogHeader>
                    <DialogTitle className="flex items-center space-x-2">
                      <FileText className="h-5 w-5" />
                      <span>{doc.title}</span>
                    </DialogTitle>
                    <DialogDescription>Référence: {doc.reference}</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-6 py-4">
                    {/* Document Info */}
                    <div className="grid grid-cols-2 gap-4 p-4 bg-slate-50 rounded-lg">
                      <div>
                        <p className="text-sm text-slate-600">Type</p>
                        <p className="font-medium">{doc.type}</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-600">Initiateur</p>
                        <p className="font-medium">{doc.initiator}</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-600">Créé le</p>
                        <p className="font-medium">{doc.createdDate}</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-600">Échéance</p>
                        <p className="font-medium">{doc.dueDate}</p>
                      </div>
                    </div>

                    {/* Workflow Progress */}
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Circuit de validation</h3>
                      <div className="space-y-4">
                        {doc.workflow.map((step, index) => (
                          <div key={step.step} className="flex items-center space-x-4">
                            <div className="flex-shrink-0">{getStepIcon(step.status)}</div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <h4 className="font-medium">{step.name}</h4>
                                <span className="text-sm text-slate-600">{step.date}</span>
                              </div>
                              <p className="text-sm text-slate-600">Assigné à: {step.user}</p>
                            </div>
                            {step.status === "current" && (
                              <div className="flex space-x-2">
                                <Button size="sm" className="bg-green-600 hover:bg-green-700">
                                  <CheckCircle className="mr-2 h-4 w-4" />
                                  Approuver
                                </Button>
                                <Button size="sm" variant="outline">
                                  <XCircle className="mr-2 h-4 w-4" />
                                  Rejeter
                                </Button>
                              </div>
                            )}
                            {index < doc.workflow.length - 1 && (
                              <ArrowRight className="h-4 w-4 text-slate-400 absolute left-6 mt-8" />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Comments */}
                    {doc.comments.length > 0 && (
                      <div>
                        <h3 className="text-lg font-semibold mb-4">Commentaires</h3>
                        <div className="space-y-3">
                          {doc.comments.map((comment, index) => (
                            <div key={index} className="p-3 bg-slate-50 rounded-lg">
                              <div className="flex items-center space-x-2 mb-2">
                                <Avatar className="h-6 w-6">
                                  <AvatarFallback className="text-xs">
                                    {comment.user
                                      .split(" ")
                                      .map((n) => n[0])
                                      .join("")}
                                  </AvatarFallback>
                                </Avatar>
                                <span className="font-medium text-sm">{comment.user}</span>
                                <span className="text-xs text-slate-500">{comment.date}</span>
                              </div>
                              <p className="text-sm">{comment.comment}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Attachments */}
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Pièces jointes</h3>
                      <div className="space-y-2">
                        {doc.attachments.map((attachment, index) => (
                          <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                            <div className="flex items-center space-x-2">
                              <FileText className="h-4 w-4 text-blue-600" />
                              <span className="text-sm">{attachment}</span>
                            </div>
                            <div className="flex space-x-2">
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Download className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex justify-end space-x-2 pt-4 border-t">
                      <Button variant="outline">
                        <MessageSquare className="mr-2 h-4 w-4" />
                        Ajouter commentaire
                      </Button>
                      <Button variant="outline">
                        <History className="mr-2 h-4 w-4" />
                        Historique complet
                      </Button>
                      <Button>
                        <Send className="mr-2 h-4 w-4" />
                        Relancer
                      </Button>
                    </div>
                  </div>
                </>
              )
            })()}
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}
