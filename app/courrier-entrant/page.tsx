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
import { Checkbox } from "@/components/ui/checkbox"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Plus,
  Search,
  Filter,
  Download,
  Upload,
  Eye,
  Edit,
  Archive,
  Clock,
  Calendar,
  FileText,
  Scan,
  Printer,
  Share2,
  MessageSquare,
  Tag,
  AlertCircle,
  CheckCircle,
  MoreHorizontal,
  ArrowLeft,
  Workflow,
  Link,
} from "lucide-react"

export default function CourrierEntrant() {
  const [selectedMail, setSelectedMail] = useState<number | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [filterPriority, setFilterPriority] = useState("all")

  const incomingMails = [
    {
      id: 1,
      reference: "CE-2024-001234",
      subject: "Demande de remboursement - Produit défectueux",
      sender: "Marie Dubois",
      senderEmail: "marie.dubois@client-abc.com",
      company: "ABC Corporation",
      receivedDate: "2024-12-29",
      receivedTime: "14:32",
      priority: "Haute",
      status: "Nouveau",
      category: "Réclamation",
      assignedTo: null,
      dueDate: "2024-12-31",
      hasAttachments: true,
      attachmentCount: 3,
      isConfidential: false,
      physicalRef: "PHYS-2024-0156",
      tags: ["Client VIP", "Urgent"],
      description:
        "Le client signale un défaut de conformité sur le produit livré le 15 décembre 2024. Demande de remboursement intégral.",
      progress: 0,
      estimatedProcessingTime: "2 jours",
    },
    {
      id: 2,
      reference: "CE-2024-001235",
      subject: "Facture n°2024-001234 - Prestation consulting",
      sender: "Service Comptabilité",
      senderEmail: "compta@fournisseur-xyz.com",
      company: "Fournisseur XYZ",
      receivedDate: "2024-12-29",
      receivedTime: "13:15",
      priority: "Normale",
      status: "En cours",
      category: "Facture",
      assignedTo: "Sophie Leroy",
      dueDate: "2025-01-05",
      hasAttachments: true,
      attachmentCount: 2,
      isConfidential: false,
      physicalRef: null,
      tags: ["Comptabilité"],
      description: "Facture pour prestation de consulting réalisée en décembre 2024. Montant: 15,000€ HT.",
      progress: 45,
      estimatedProcessingTime: "5 jours",
    },
    {
      id: 3,
      reference: "CE-2024-001236",
      subject: "Contrat de partenariat - Révision des clauses",
      sender: "Cabinet Juridique Durand",
      senderEmail: "contact@cabinet-durand.fr",
      company: "Cabinet Durand & Associés",
      receivedDate: "2024-12-28",
      receivedTime: "16:45",
      priority: "Haute",
      status: "En attente validation",
      category: "Contrat",
      assignedTo: "Pierre Durand",
      dueDate: "2024-12-30",
      hasAttachments: true,
      attachmentCount: 5,
      isConfidential: true,
      physicalRef: "PHYS-2024-0157",
      tags: ["Confidentiel", "Juridique", "Partenariat"],
      description: "Révision des clauses contractuelles suite aux nouvelles réglementations européennes.",
      progress: 80,
      estimatedProcessingTime: "3 jours",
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
      case "Nouveau":
        return "bg-green-100 text-green-800 border-green-200"
      case "En cours":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "En attente validation":
        return "bg-amber-100 text-amber-800 border-amber-200"
      case "Terminé":
        return "bg-emerald-100 text-emerald-800 border-emerald-200"
      case "Archivé":
        return "bg-gray-100 text-gray-800 border-gray-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const filteredMails = incomingMails.filter((mail) => {
    const matchesSearch =
      mail.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mail.sender.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mail.reference.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = filterStatus === "all" || mail.status === filterStatus
    const matchesPriority = filterPriority === "all" || mail.priority === filterPriority

    return matchesSearch && matchesStatus && matchesPriority
  })

  if (selectedMail) {
    const mail = incomingMails.find((m) => m.id === selectedMail)
    if (!mail) return null

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-4 mb-4">
              <Button variant="outline" onClick={() => setSelectedMail(null)} className="bg-transparent">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Retour à la liste
              </Button>
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-slate-900">{mail.subject}</h1>
                <p className="text-slate-600">Référence: {mail.reference}</p>
              </div>
              <div className="flex items-center space-x-2">
                <Badge variant="outline" className={getPriorityColor(mail.priority)}>
                  {mail.priority}
                </Badge>
                <Badge variant="outline" className={getStatusColor(mail.status)}>
                  {mail.status}
                </Badge>
                {mail.isConfidential && (
                  <Badge variant="outline" className="bg-purple-100 text-purple-800 border-purple-200">
                    Confidentiel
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
                  <CardTitle>Détails du courrier</CardTitle>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="details" className="space-y-6">
                    <TabsList className="grid w-full grid-cols-4">
                      <TabsTrigger value="details">Informations</TabsTrigger>
                      <TabsTrigger value="content">Contenu</TabsTrigger>
                      <TabsTrigger value="attachments">Pièces jointes</TabsTrigger>
                      <TabsTrigger value="workflow">Workflow</TabsTrigger>
                    </TabsList>

                    <TabsContent value="details" className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <div>
                            <Label>Expéditeur</Label>
                            <div className="mt-1 p-3 bg-slate-50 rounded-lg">
                              <p className="font-medium">{mail.sender}</p>
                              <p className="text-sm text-slate-600">{mail.senderEmail}</p>
                              <p className="text-sm text-slate-600">{mail.company}</p>
                            </div>
                          </div>
                          <div>
                            <Label>Catégorie</Label>
                            <Select defaultValue={mail.category.toLowerCase()}>
                              <SelectTrigger className="mt-1">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="réclamation">Réclamation</SelectItem>
                                <SelectItem value="facture">Facture</SelectItem>
                                <SelectItem value="contrat">Contrat</SelectItem>
                                <SelectItem value="rh">Ressources Humaines</SelectItem>
                                <SelectItem value="juridique">Juridique</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label>Priorité</Label>
                            <Select defaultValue={mail.priority.toLowerCase()}>
                              <SelectTrigger className="mt-1">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="basse">Basse</SelectItem>
                                <SelectItem value="normale">Normale</SelectItem>
                                <SelectItem value="haute">Haute</SelectItem>
                                <SelectItem value="urgente">Urgente</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        <div className="space-y-4">
                          <div>
                            <Label>Assigné à</Label>
                            <Select defaultValue={mail.assignedTo || "non-assigne"}>
                              <SelectTrigger className="mt-1">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="non-assigne">Non assigné</SelectItem>
                                <SelectItem value="jean-martin">Jean Martin</SelectItem>
                                <SelectItem value="sophie-leroy">Sophie Leroy</SelectItem>
                                <SelectItem value="pierre-durand">Pierre Durand</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label>Date d'échéance</Label>
                            <Input type="date" defaultValue={mail.dueDate} className="mt-1" />
                          </div>
                          <div>
                            <Label>Référence physique</Label>
                            <div className="mt-1 flex space-x-2">
                              <Input
                                value={mail.physicalRef || ""}
                                placeholder="Aucune référence physique"
                                readOnly={!mail.physicalRef}
                              />
                              {!mail.physicalRef && (
                                <Button variant="outline" size="sm">
                                  <Link className="h-4 w-4" />
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div>
                        <Label>Étiquettes</Label>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {mail.tags.map((tag, index) => (
                            <Badge key={index} variant="secondary">
                              <Tag className="mr-1 h-3 w-3" />
                              {tag}
                            </Badge>
                          ))}
                          <Button variant="outline" size="sm">
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Checkbox id="confidential" defaultChecked={mail.isConfidential} />
                        <Label htmlFor="confidential">Document confidentiel</Label>
                      </div>
                    </TabsContent>

                    <TabsContent value="content" className="space-y-6">
                      <div>
                        <Label>Description / Contenu</Label>
                        <Textarea
                          className="mt-2 min-h-[200px]"
                          defaultValue={mail.description}
                          placeholder="Saisir le contenu du courrier..."
                        />
                      </div>
                      <div>
                        <Label>Notes internes</Label>
                        <Textarea className="mt-2 min-h-[120px]" placeholder="Ajouter des notes internes..." />
                      </div>
                    </TabsContent>

                    <TabsContent value="attachments" className="space-y-6">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold">Pièces jointes ({mail.attachmentCount})</h3>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            <Scan className="mr-2 h-4 w-4" />
                            Scanner
                          </Button>
                          <Button variant="outline" size="sm">
                            <Upload className="mr-2 h-4 w-4" />
                            Ajouter
                          </Button>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                          { name: "facture_original.pdf", size: "2.4 MB", type: "PDF" },
                          { name: "justificatif_achat.jpg", size: "1.8 MB", type: "Image" },
                          { name: "correspondance_client.docx", size: "856 KB", type: "Document" },
                        ].map((file, index) => (
                          <div
                            key={index}
                            className="flex items-center space-x-3 p-4 border border-slate-200 rounded-lg"
                          >
                            <FileText className="h-8 w-8 text-blue-600" />
                            <div className="flex-1">
                              <p className="font-medium">{file.name}</p>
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
                      </div>
                    </TabsContent>

                    <TabsContent value="workflow" className="space-y-6">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <h3 className="text-lg font-semibold">Progression du traitement</h3>
                          <span className="text-sm text-slate-600">{mail.progress}% terminé</span>
                        </div>
                        <Progress value={mail.progress} className="h-3" />

                        <div className="space-y-3">
                          {[
                            { step: "Réception", status: "completed", date: "29/12/2024 14:32" },
                            { step: "Classification", status: "completed", date: "29/12/2024 14:45" },
                            { step: "Traitement", status: "current", date: "En cours" },
                            { step: "Validation", status: "pending", date: "En attente" },
                            { step: "Archivage", status: "pending", date: "En attente" },
                          ].map((item, index) => (
                            <div key={index} className="flex items-center space-x-3 p-3 bg-slate-50 rounded-lg">
                              {item.status === "completed" ? (
                                <CheckCircle className="h-5 w-5 text-emerald-600" />
                              ) : item.status === "current" ? (
                                <Clock className="h-5 w-5 text-blue-600" />
                              ) : (
                                <div className="h-5 w-5 rounded-full border-2 border-slate-300" />
                              )}
                              <div className="flex-1">
                                <p className="font-medium">{item.step}</p>
                                <p className="text-sm text-slate-600">{item.date}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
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
                    <Workflow className="mr-2 h-4 w-4" />
                    Traiter le courrier
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Share2 className="mr-2 h-4 w-4" />
                    Transférer
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Printer className="mr-2 h-4 w-4" />
                    Imprimer
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Archive className="mr-2 h-4 w-4" />
                    Archiver
                  </Button>
                </CardContent>
              </Card>

              {/* Informations */}
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Informations</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Reçu le:</span>
                    <span className="font-medium">
                      {mail.receivedDate} à {mail.receivedTime}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Échéance:</span>
                    <span className="font-medium">{mail.dueDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Temps estimé:</span>
                    <span className="font-medium">{mail.estimatedProcessingTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Pièces jointes:</span>
                    <span className="font-medium">{mail.attachmentCount}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Commentaires */}
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Commentaires</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3 max-h-48 overflow-y-auto">
                    <div className="flex space-x-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>JM</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="text-sm font-medium">Jean Martin</p>
                        <p className="text-sm text-slate-700">Document reçu et classifié. Priorité haute confirmée.</p>
                        <p className="text-xs text-slate-500">Il y a 2 heures</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Textarea placeholder="Ajouter un commentaire..." className="min-h-[80px]" />
                    <Button size="sm" className="w-full">
                      <MessageSquare className="mr-2 h-4 w-4" />
                      Ajouter
                    </Button>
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
              <h1 className="text-3xl font-bold text-slate-900">Courrier Entrant</h1>
              <p className="text-slate-600">Gestion et traitement des courriers reçus</p>
            </div>
            <div className="flex items-center space-x-3">
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                    <Plus className="mr-2 h-4 w-4" />
                    Nouveau courrier
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Enregistrer un nouveau courrier</DialogTitle>
                    <DialogDescription>Saisir les informations du courrier entrant</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-6 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Objet</Label>
                        <Input placeholder="Objet du courrier..." />
                      </div>
                      <div>
                        <Label>Expéditeur</Label>
                        <Input placeholder="Nom de l'expéditeur..." />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Email</Label>
                        <Input type="email" placeholder="email@exemple.com" />
                      </div>
                      <div>
                        <Label>Société</Label>
                        <Input placeholder="Nom de la société..." />
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <Label>Catégorie</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionner..." />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="reclamation">Réclamation</SelectItem>
                            <SelectItem value="facture">Facture</SelectItem>
                            <SelectItem value="contrat">Contrat</SelectItem>
                            <SelectItem value="rh">RH</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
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
                            <SelectItem value="urgente">Urgente</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>Date d'échéance</Label>
                        <Input type="date" />
                      </div>
                    </div>
                    <div>
                      <Label>Description</Label>
                      <Textarea placeholder="Description du courrier..." />
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="confidential-new" />
                      <Label htmlFor="confidential-new">Document confidentiel</Label>
                    </div>
                    <div className="flex justify-end space-x-2">
                      <Button variant="outline">Annuler</Button>
                      <Button>Enregistrer</Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
              <Button variant="outline">
                <Scan className="mr-2 h-4 w-4" />
                Scanner
              </Button>
              <Button variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Exporter
              </Button>
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm mb-8">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4 mb-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                <Input
                  placeholder="Rechercher par objet, expéditeur, référence..."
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
                  <SelectItem value="Nouveau">Nouveau</SelectItem>
                  <SelectItem value="En cours">En cours</SelectItem>
                  <SelectItem value="En attente validation">En attente validation</SelectItem>
                  <SelectItem value="Terminé">Terminé</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterPriority} onValueChange={setFilterPriority}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes les priorités</SelectItem>
                  <SelectItem value="Basse">Basse</SelectItem>
                  <SelectItem value="Normale">Normale</SelectItem>
                  <SelectItem value="Haute">Haute</SelectItem>
                  <SelectItem value="Urgente">Urgente</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Filter className="mr-2 h-4 w-4" />
                Plus de filtres
              </Button>
            </div>

            <div className="flex items-center space-x-2 text-sm text-slate-600">
              <span>{filteredMails.length} courrier(s) trouvé(s)</span>
              {(filterStatus !== "all" || filterPriority !== "all" || searchQuery) && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setSearchQuery("")
                    setFilterStatus("all")
                    setFilterPriority("all")
                  }}
                >
                  Effacer les filtres
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Mail List */}
        <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Liste des courriers entrants</CardTitle>
            <CardDescription>Cliquez sur un courrier pour le consulter en détail</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Référence</TableHead>
                  <TableHead>Objet</TableHead>
                  <TableHead>Expéditeur</TableHead>
                  <TableHead>Reçu le</TableHead>
                  <TableHead>Priorité</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead>Assigné à</TableHead>
                  <TableHead>Échéance</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredMails.map((mail) => (
                  <TableRow
                    key={mail.id}
                    className="cursor-pointer hover:bg-slate-50"
                    onClick={() => setSelectedMail(mail.id)}
                  >
                    <TableCell className="font-medium">
                      <div className="flex items-center space-x-2">
                        <span>{mail.reference}</span>
                        {mail.hasAttachments && <FileText className="h-4 w-4 text-blue-600" />}
                        {mail.isConfidential && <AlertCircle className="h-4 w-4 text-purple-600" />}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium truncate max-w-xs">{mail.subject}</p>
                        <div className="flex space-x-1 mt-1">
                          {mail.tags.slice(0, 2).map((tag, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{mail.sender}</p>
                        <p className="text-sm text-slate-600">{mail.company}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p>{mail.receivedDate}</p>
                        <p className="text-sm text-slate-600">{mail.receivedTime}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={getPriorityColor(mail.priority)}>
                        {mail.priority}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={getStatusColor(mail.status)}>
                        {mail.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {mail.assignedTo ? (
                        <div className="flex items-center space-x-2">
                          <Avatar className="h-6 w-6">
                            <AvatarFallback className="text-xs">
                              {mail.assignedTo
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-sm">{mail.assignedTo}</span>
                        </div>
                      ) : (
                        <span className="text-slate-400">Non assigné</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4 text-slate-400" />
                        <span>{mail.dueDate}</span>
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
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
