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
  Clock,
  Calendar,
  FileText,
  Send,
  CheckCircle,
  XCircle,
  Shield,
  Key,
  BadgeIcon as Certificate,
  Stamp,
  ArrowLeft,
  RefreshCw,
  History,
  Lock,
} from "lucide-react"

export default function SignatureElectronique() {
  const [selectedDocument, setSelectedDocument] = useState<number | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")

  const signatureRequests = [
    {
      id: 1,
      reference: "SIG-2024-001234",
      title: "Contrat de partenariat - Société ABC",
      documentType: "Contrat",
      requester: "Pierre Durand",
      createdDate: "2024-12-29",
      dueDate: "2024-12-31",
      status: "En attente",
      priority: "Haute",
      signers: [
        {
          name: "Marie Dubois",
          email: "marie.dubois@abc.com",
          status: "En attente",
          signedDate: null,
          role: "Directeur ABC",
        },
        {
          name: "Pierre Durand",
          email: "pierre.durand@luvvix.com",
          status: "Signé",
          signedDate: "2024-12-29 14:30",
          role: "Directeur LuvviX",
        },
      ],
      workflow: "Séquentiel",
      signatureType: "Qualifiée",
      certificateLevel: "eIDAS",
      auditTrail: true,
      reminderSent: 1,
      progress: 50,
    },
    {
      id: 2,
      reference: "SIG-2024-001235",
      title: "Accord de confidentialité - Nouveau client",
      documentType: "NDA",
      requester: "Sophie Leroy",
      createdDate: "2024-12-28",
      dueDate: "2025-01-02",
      status: "Terminé",
      priority: "Normale",
      signers: [
        {
          name: "Jean Dupont",
          email: "jean.dupont@client.com",
          status: "Signé",
          signedDate: "2024-12-28 16:45",
          role: "Responsable Projet",
        },
        {
          name: "Sophie Leroy",
          email: "sophie.leroy@luvvix.com",
          status: "Signé",
          signedDate: "2024-12-28 17:20",
          role: "Responsable Commercial",
        },
      ],
      workflow: "Parallèle",
      signatureType: "Avancée",
      certificateLevel: "eIDAS",
      auditTrail: true,
      reminderSent: 0,
      progress: 100,
    },
    {
      id: 3,
      reference: "SIG-2024-001236",
      title: "Avenant au contrat de travail - Jean Martin",
      documentType: "RH",
      requester: "Service RH",
      createdDate: "2024-12-27",
      dueDate: "2024-12-30",
      status: "Refusé",
      priority: "Normale",
      signers: [
        {
          name: "Jean Martin",
          email: "jean.martin@luvvix.com",
          status: "Refusé",
          signedDate: null,
          role: "Employé",
          refusalReason: "Désaccord sur les conditions",
        },
        { name: "Directeur RH", email: "rh@luvvix.com", status: "En attente", signedDate: null, role: "Directeur RH" },
      ],
      workflow: "Séquentiel",
      signatureType: "Simple",
      certificateLevel: "Standard",
      auditTrail: true,
      reminderSent: 2,
      progress: 0,
    },
  ]

  const certificates = [
    {
      id: 1,
      name: "Certificat LuvviX - Direction",
      type: "Qualifié",
      issuer: "CertEurope",
      validFrom: "2024-01-01",
      validTo: "2025-12-31",
      status: "Actif",
      usage: "Signature documents contractuels",
      algorithm: "RSA-2048",
    },
    {
      id: 2,
      name: "Certificat LuvviX - Commercial",
      type: "Avancé",
      issuer: "Certinomis",
      validFrom: "2024-06-01",
      validTo: "2025-05-31",
      status: "Actif",
      usage: "Signature documents commerciaux",
      algorithm: "ECDSA-256",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "En attente":
        return "bg-amber-100 text-amber-800 border-amber-200"
      case "En cours":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "Terminé":
        return "bg-green-100 text-green-800 border-green-200"
      case "Refusé":
        return "bg-red-100 text-red-800 border-red-200"
      case "Expiré":
        return "bg-gray-100 text-gray-800 border-gray-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getSignerStatusColor = (status: string) => {
    switch (status) {
      case "Signé":
        return "bg-green-100 text-green-800 border-green-200"
      case "En attente":
        return "bg-amber-100 text-amber-800 border-amber-200"
      case "Refusé":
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

  const filteredRequests = signatureRequests.filter((request) => {
    const matchesSearch =
      request.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      request.reference.toLowerCase().includes(searchQuery.toLowerCase()) ||
      request.requester.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = filterStatus === "all" || request.status === filterStatus

    return matchesSearch && matchesStatus
  })

  if (selectedDocument) {
    const doc = signatureRequests.find((d) => d.id === selectedDocument)
    if (!doc) return null

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-4 mb-4">
              <Button variant="outline" onClick={() => setSelectedDocument(null)} className="bg-transparent">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Retour à la liste
              </Button>
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-slate-900">{doc.title}</h1>
                <p className="text-slate-600">Référence: {doc.reference}</p>
              </div>
              <div className="flex items-center space-x-2">
                <Badge variant="outline" className={getPriorityColor(doc.priority)}>
                  {doc.priority}
                </Badge>
                <Badge variant="outline" className={getStatusColor(doc.status)}>
                  {doc.status}
                </Badge>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Processus de signature</CardTitle>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="signers" className="space-y-6">
                    <TabsList className="grid w-full grid-cols-4">
                      <TabsTrigger value="signers">Signataires</TabsTrigger>
                      <TabsTrigger value="document">Document</TabsTrigger>
                      <TabsTrigger value="workflow">Workflow</TabsTrigger>
                      <TabsTrigger value="audit">Audit</TabsTrigger>
                    </TabsList>

                    <TabsContent value="signers" className="space-y-6">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold">Progression des signatures</h3>
                        <span className="text-sm text-slate-600">{doc.progress}% terminé</span>
                      </div>
                      <Progress value={doc.progress} className="h-3" />

                      <div className="space-y-4">
                        {doc.signers.map((signer, index) => (
                          <div key={index} className="p-4 border border-slate-200 rounded-lg">
                            <div className="flex items-center justify-between mb-3">
                              <div className="flex items-center space-x-3">
                                <Avatar className="h-10 w-10">
                                  <AvatarFallback>
                                    {signer.name
                                      .split(" ")
                                      .map((n) => n[0])
                                      .join("")}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <p className="font-medium">{signer.name}</p>
                                  <p className="text-sm text-slate-600">{signer.email}</p>
                                  <p className="text-sm text-slate-500">{signer.role}</p>
                                </div>
                              </div>
                              <div className="text-right">
                                <Badge variant="outline" className={getSignerStatusColor(signer.status)}>
                                  {signer.status}
                                </Badge>
                                {signer.signedDate && (
                                  <p className="text-sm text-slate-600 mt-1">Signé le {signer.signedDate}</p>
                                )}
                              </div>
                            </div>

                            {signer.status === "Refusé" && signer.refusalReason && (
                              <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                                <p className="text-sm text-red-800">
                                  <strong>Motif du refus:</strong> {signer.refusalReason}
                                </p>
                              </div>
                            )}

                            {signer.status === "En attente" && (
                              <div className="flex space-x-2 mt-3">
                                <Button size="sm" variant="outline">
                                  <Send className="mr-2 h-4 w-4" />
                                  Relancer
                                </Button>
                                <Button size="sm" variant="outline">
                                  <Edit className="mr-2 h-4 w-4" />
                                  Modifier
                                </Button>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </TabsContent>

                    <TabsContent value="document" className="space-y-6">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold">Document à signer</h3>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            <Eye className="mr-2 h-4 w-4" />
                            Prévisualiser
                          </Button>
                          <Button variant="outline" size="sm">
                            <Download className="mr-2 h-4 w-4" />
                            Télécharger
                          </Button>
                        </div>
                      </div>

                      <div className="p-4 border border-slate-200 rounded-lg">
                        <div className="flex items-center space-x-3 mb-4">
                          <FileText className="h-12 w-12 text-blue-600" />
                          <div>
                            <p className="font-medium text-lg">{doc.title}</p>
                            <p className="text-sm text-slate-600">Type: {doc.documentType}</p>
                            <p className="text-sm text-slate-600">Créé le: {doc.createdDate}</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-slate-600">Type de signature:</p>
                            <p className="font-medium">{doc.signatureType}</p>
                          </div>
                          <div>
                            <p className="text-slate-600">Niveau de certificat:</p>
                            <p className="font-medium">{doc.certificateLevel}</p>
                          </div>
                          <div>
                            <p className="text-slate-600">Workflow:</p>
                            <p className="font-medium">{doc.workflow}</p>
                          </div>
                          <div>
                            <p className="text-slate-600">Piste d'audit:</p>
                            <p className="font-medium">{doc.auditTrail ? "Activée" : "Désactivée"}</p>
                          </div>
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="workflow" className="space-y-6">
                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Étapes du workflow</h3>

                        <div className="space-y-3">
                          {[
                            { step: "Création", status: "completed", date: doc.createdDate, user: doc.requester },
                            {
                              step: "Envoi aux signataires",
                              status: "completed",
                              date: doc.createdDate,
                              user: "Système",
                            },
                            { step: "Signatures en cours", status: "current", date: "En cours", user: "Signataires" },
                            { step: "Finalisation", status: "pending", date: "En attente", user: "Système" },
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
                                <p className="text-sm text-slate-600">
                                  {item.user} - {item.date}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="audit" className="space-y-6">
                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Piste d'audit</h3>

                        <div className="space-y-3">
                          {[
                            {
                              timestamp: "2024-12-29 14:30:15",
                              action: "Signature apposée",
                              user: "Pierre Durand",
                              details: "Signature qualifiée avec certificat eIDAS",
                              ip: "192.168.1.10",
                            },
                            {
                              timestamp: "2024-12-29 10:15:30",
                              action: "Document envoyé",
                              user: "Système",
                              details: "Envoi par email aux signataires",
                              ip: "127.0.0.1",
                            },
                            {
                              timestamp: "2024-12-29 10:00:00",
                              action: "Document créé",
                              user: "Pierre Durand",
                              details: "Création de la demande de signature",
                              ip: "192.168.1.10",
                            },
                          ].map((entry, index) => (
                            <div key={index} className="p-3 border border-slate-200 rounded-lg">
                              <div className="flex justify-between items-start mb-2">
                                <p className="font-medium">{entry.action}</p>
                                <span className="text-sm text-slate-500">{entry.timestamp}</span>
                              </div>
                              <p className="text-sm text-slate-600 mb-1">{entry.details}</p>
                              <div className="flex justify-between text-xs text-slate-500">
                                <span>Utilisateur: {entry.user}</span>
                                <span>IP: {entry.ip}</span>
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
                  {doc.status === "En attente" && (
                    <>
                      <Button className="w-full justify-start bg-gradient-to-r from-blue-600 to-blue-700">
                        <Send className="mr-2 h-4 w-4" />
                        Relancer signataires
                      </Button>
                      <Button variant="outline" className="w-full justify-start bg-transparent">
                        <Edit className="mr-2 h-4 w-4" />
                        Modifier workflow
                      </Button>
                    </>
                  )}
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Download className="mr-2 h-4 w-4" />
                    Télécharger document
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Certificate className="mr-2 h-4 w-4" />
                    Certificat de signature
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <History className="mr-2 h-4 w-4" />
                    Historique complet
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
                    <span className="text-slate-600">Créé le:</span>
                    <span className="font-medium">{doc.createdDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Échéance:</span>
                    <span className="font-medium">{doc.dueDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Demandeur:</span>
                    <span className="font-medium">{doc.requester}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Signataires:</span>
                    <span className="font-medium">{doc.signers.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Relances envoyées:</span>
                    <span className="font-medium">{doc.reminderSent}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Sécurité */}
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Sécurité</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="flex items-center space-x-2">
                    <Shield className="h-4 w-4 text-green-600" />
                    <span>Signature {doc.signatureType}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Certificate className="h-4 w-4 text-blue-600" />
                    <span>Certificat {doc.certificateLevel}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Lock className="h-4 w-4 text-purple-600" />
                    <span>Chiffrement AES-256</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <History className="h-4 w-4 text-orange-600" />
                    <span>Piste d'audit complète</span>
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
              <h1 className="text-3xl font-bold text-slate-900">Signature Électronique</h1>
              <p className="text-slate-600">Gestion des processus de signature numérique</p>
            </div>
            <div className="flex items-center space-x-3">
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700">
                    <Plus className="mr-2 h-4 w-4" />
                    Nouvelle signature
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-3xl">
                  <DialogHeader>
                    <DialogTitle>Créer une demande de signature</DialogTitle>
                    <DialogDescription>Configurer un nouveau processus de signature électronique</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-6 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Titre du document</Label>
                        <Input placeholder="Titre du document à signer..." />
                      </div>
                      <div>
                        <Label>Type de document</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionner..." />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="contrat">Contrat</SelectItem>
                            <SelectItem value="nda">Accord de confidentialité</SelectItem>
                            <SelectItem value="rh">Document RH</SelectItem>
                            <SelectItem value="facture">Facture</SelectItem>
                            <SelectItem value="autre">Autre</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Type de signature</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionner..." />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="simple">Simple</SelectItem>
                            <SelectItem value="avancee">Avancée</SelectItem>
                            <SelectItem value="qualifiee">Qualifiée</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>Workflow</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionner..." />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="sequentiel">Séquentiel</SelectItem>
                            <SelectItem value="parallele">Parallèle</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div>
                      <Label>Date d'échéance</Label>
                      <Input type="date" />
                    </div>
                    <div>
                      <Label>Signataires</Label>
                      <div className="space-y-3 mt-2">
                        <div className="flex space-x-2">
                          <Input placeholder="Nom du signataire" className="flex-1" />
                          <Input placeholder="email@exemple.com" className="flex-1" />
                          <Button variant="outline" size="sm">
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="audit-trail" />
                        <Label htmlFor="audit-trail">Activer la piste d'audit</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="reminders" />
                        <Label htmlFor="reminders">Envoyer des rappels automatiques</Label>
                      </div>
                    </div>
                    <div className="flex justify-end space-x-2">
                      <Button variant="outline">Annuler</Button>
                      <Button>Créer la demande</Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
              <Button variant="outline">
                <Upload className="mr-2 h-4 w-4" />
                Importer document
              </Button>
              <Button variant="outline">
                <Key className="mr-2 h-4 w-4" />
                Certificats
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">En attente</CardTitle>
              <Clock className="h-4 w-4 text-amber-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">12</div>
              <p className="text-xs text-slate-600 mt-1">Signatures en cours</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Terminées</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">156</div>
              <p className="text-xs text-slate-600 mt-1">Ce mois-ci</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Refusées</CardTitle>
              <XCircle className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">3</div>
              <p className="text-xs text-slate-600 mt-1">Nécessitent attention</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Certificats</CardTitle>
              <Certificate className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">5</div>
              <p className="text-xs text-slate-600 mt-1">Actifs</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="requests" className="space-y-6">
          <TabsList className="bg-slate-100 p-1">
            <TabsTrigger value="requests" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
              Demandes de signature
            </TabsTrigger>
            <TabsTrigger value="certificates" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
              Certificats
            </TabsTrigger>
            <TabsTrigger value="templates" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
              Modèles
            </TabsTrigger>
          </TabsList>

          <TabsContent value="requests">
            {/* Filters and Search */}
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm mb-6">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                    <Input
                      placeholder="Rechercher par titre, référence, demandeur..."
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
                      <SelectItem value="Refusé">Refusé</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline">
                    <Filter className="mr-2 h-4 w-4" />
                    Plus de filtres
                  </Button>
                </div>

                <div className="flex items-center space-x-2 text-sm text-slate-600">
                  <span>{filteredRequests.length} demande(s) trouvée(s)</span>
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

            {/* Requests Table */}
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Demandes de signature</CardTitle>
                <CardDescription>Cliquez sur une demande pour voir les détails</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Référence</TableHead>
                      <TableHead>Titre</TableHead>
                      <TableHead>Demandeur</TableHead>
                      <TableHead>Créé le</TableHead>
                      <TableHead>Échéance</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead>Progression</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredRequests.map((request) => (
                      <TableRow
                        key={request.id}
                        className="cursor-pointer hover:bg-slate-50"
                        onClick={() => setSelectedDocument(request.id)}
                      >
                        <TableCell className="font-medium">
                          <div className="flex items-center space-x-2">
                            <span>{request.reference}</span>
                            {request.signatureType === "Qualifiée" && <Shield className="h-4 w-4 text-green-600" />}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium truncate max-w-xs">{request.title}</p>
                            <p className="text-sm text-slate-600">{request.documentType}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Avatar className="h-6 w-6">
                              <AvatarFallback className="text-xs">
                                {request.requester
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <span className="text-sm">{request.requester}</span>
                          </div>
                        </TableCell>
                        <TableCell>{request.createdDate}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Calendar className="h-4 w-4 text-slate-400" />
                            <span>{request.dueDate}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className={getStatusColor(request.status)}>
                            {request.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Progress value={request.progress} className="w-16 h-2" />
                            <span className="text-sm text-slate-600">{request.progress}%</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-1">
                            <Button variant="ghost" size="sm" onClick={(e) => e.stopPropagation()}>
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" onClick={(e) => e.stopPropagation()}>
                              <Send className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" onClick={(e) => e.stopPropagation()}>
                              <Download className="h-4 w-4" />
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

          <TabsContent value="certificates">
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Certificats de signature</CardTitle>
                    <CardDescription>Gestion des certificats numériques</CardDescription>
                  </div>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Nouveau certificat
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {certificates.map((cert) => (
                    <div key={cert.id} className="p-4 border border-slate-200 rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <Certificate className="h-8 w-8 text-blue-600" />
                          <div>
                            <h3 className="font-semibold">{cert.name}</h3>
                            <p className="text-sm text-slate-600">Émis par {cert.issuer}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge variant="outline" className="bg-green-100 text-green-800">
                            {cert.status}
                          </Badge>
                          <Badge variant="outline">{cert.type}</Badge>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-slate-600">Valide du:</p>
                          <p className="font-medium">{cert.validFrom}</p>
                        </div>
                        <div>
                          <p className="text-slate-600">Valide jusqu'au:</p>
                          <p className="font-medium">{cert.validTo}</p>
                        </div>
                        <div>
                          <p className="text-slate-600">Algorithme:</p>
                          <p className="font-medium">{cert.algorithm}</p>
                        </div>
                        <div>
                          <p className="text-slate-600">Usage:</p>
                          <p className="font-medium">{cert.usage}</p>
                        </div>
                      </div>

                      <div className="flex space-x-2 mt-4">
                        <Button variant="outline" size="sm">
                          <Eye className="mr-2 h-4 w-4" />
                          Détails
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="mr-2 h-4 w-4" />
                          Télécharger
                        </Button>
                        <Button variant="outline" size="sm">
                          <RefreshCw className="mr-2 h-4 w-4" />
                          Renouveler
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="templates">
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Modèles de signature</CardTitle>
                <CardDescription>Modèles prédéfinis pour accélérer les processus</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Stamp className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">Modèles de signature</h3>
                  <p className="text-slate-600">Fonctionnalité de modèles à implémenter</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
