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
import {
  FileSignature,
  User,
  Clock,
  CheckCircle,
  Mail,
  Calendar,
  Download,
  Eye,
  Send,
  Plus,
  Shield,
  FileText,
  History,
} from "lucide-react"

export default function SignatureModule() {
  const [activeTab, setActiveTab] = useState("pending")
  const [selectedDocument, setSelectedDocument] = useState<number | null>(null)

  const pendingSignatures = [
    {
      id: 1,
      title: "Contrat de prestation - Client ABC",
      type: "Contrat commercial",
      requester: "Sophie Leroy",
      dueDate: "2024-12-31",
      priority: "Haute",
      status: "En attente",
      signers: [
        { name: "Pierre Durand", role: "Directeur", status: "pending", order: 1 },
        { name: "Marie Martin", role: "Responsable Juridique", status: "pending", order: 2 },
      ],
      progress: 0,
      createdAt: "2024-12-29",
    },
    {
      id: 2,
      title: "Accord de confidentialité - Partenaire XYZ",
      type: "Document juridique",
      requester: "Jean Dubois",
      dueDate: "2025-01-02",
      priority: "Normale",
      status: "En cours",
      signers: [
        { name: "Pierre Durand", role: "Directeur", status: "signed", order: 1 },
        { name: "Client XYZ", role: "Partenaire externe", status: "pending", order: 2 },
      ],
      progress: 50,
      createdAt: "2024-12-28",
    },
  ]

  const completedSignatures = [
    {
      id: 3,
      title: "Facture n°2024-001234",
      type: "Document comptable",
      requester: "Service Comptabilité",
      completedDate: "2024-12-27",
      signers: [
        { name: "Pierre Durand", role: "Directeur", status: "signed", signedAt: "2024-12-27 14:30" },
        { name: "Sophie Leroy", role: "Responsable", status: "signed", signedAt: "2024-12-27 15:45" },
      ],
      certificateId: "CERT-2024-001234",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "En attente":
        return "bg-amber-100 text-amber-800 border-amber-200"
      case "En cours":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "Terminé":
        return "bg-emerald-100 text-emerald-800 border-emerald-200"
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
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 mb-2">Signature Électronique</h1>
              <p className="text-slate-600">Gestion des signatures numériques sécurisées</p>
            </div>
            <div className="flex items-center space-x-3">
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                    <Plus className="mr-2 h-4 w-4" />
                    Nouvelle demande
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Nouvelle demande de signature</DialogTitle>
                    <DialogDescription>Créer une nouvelle demande de signature électronique</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-6 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="document-title">Titre du document</Label>
                        <Input id="document-title" placeholder="Ex: Contrat de prestation..." />
                      </div>
                      <div>
                        <Label htmlFor="document-type">Type de document</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionner un type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="contract">Contrat</SelectItem>
                            <SelectItem value="agreement">Accord</SelectItem>
                            <SelectItem value="invoice">Facture</SelectItem>
                            <SelectItem value="other">Autre</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="description">Description</Label>
                      <Textarea id="description" placeholder="Description du document..." />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="priority">Priorité</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionner la priorité" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="low">Basse</SelectItem>
                            <SelectItem value="normal">Normale</SelectItem>
                            <SelectItem value="high">Haute</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="due-date">Date d'échéance</Label>
                        <Input id="due-date" type="date" />
                      </div>
                    </div>
                    <div>
                      <Label>Signataires</Label>
                      <div className="space-y-2 mt-2">
                        <div className="flex items-center space-x-2 p-3 border rounded-lg">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback>PD</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <p className="font-medium">Pierre Durand</p>
                            <p className="text-sm text-slate-600">Directeur</p>
                          </div>
                          <Badge variant="outline">Ordre: 1</Badge>
                        </div>
                        <Button variant="outline" className="w-full bg-transparent">
                          <Plus className="mr-2 h-4 w-4" />
                          Ajouter un signataire
                        </Button>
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
                <Download className="mr-2 h-4 w-4" />
                Exporter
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
              <div className="text-2xl font-bold text-slate-900">8</div>
              <p className="text-xs text-slate-600 mt-1">Documents à signer</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">En cours</CardTitle>
              <FileSignature className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">12</div>
              <p className="text-xs text-slate-600 mt-1">Processus actifs</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Terminées</CardTitle>
              <CheckCircle className="h-4 w-4 text-emerald-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">156</div>
              <p className="text-xs text-slate-600 mt-1">Ce mois-ci</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Certificats</CardTitle>
              <Shield className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">1,247</div>
              <p className="text-xs text-slate-600 mt-1">Certificats émis</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-slate-100 p-1">
            <TabsTrigger value="pending" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
              En attente de signature
            </TabsTrigger>
            <TabsTrigger value="completed" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
              Signatures terminées
            </TabsTrigger>
            <TabsTrigger value="certificates" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
              Certificats
            </TabsTrigger>
            <TabsTrigger value="settings" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
              Paramètres
            </TabsTrigger>
          </TabsList>

          <TabsContent value="pending">
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Documents en attente de signature</CardTitle>
                <CardDescription>Gérez les demandes de signature en cours</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <div className="space-y-0">
                  {pendingSignatures.map((doc, index) => (
                    <div
                      key={doc.id}
                      className={`p-6 hover:bg-slate-50 transition-colors cursor-pointer ${
                        index !== pendingSignatures.length - 1 ? "border-b border-slate-100" : ""
                      }`}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="font-semibold text-slate-900">{doc.title}</h3>
                            <Badge variant="outline" className={getPriorityColor(doc.priority)}>
                              {doc.priority}
                            </Badge>
                            <Badge variant="outline" className={getStatusColor(doc.status)}>
                              {doc.status}
                            </Badge>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-slate-600 mb-4">
                            <div className="flex items-center space-x-2">
                              <FileText className="h-4 w-4" />
                              <span>{doc.type}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <User className="h-4 w-4" />
                              <span>Demandé par: {doc.requester}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Calendar className="h-4 w-4" />
                              <span>Échéance: {doc.dueDate}</span>
                            </div>
                          </div>

                          <div className="mb-4">
                            <div className="flex items-center justify-between text-sm mb-2">
                              <span className="text-slate-600">Progression des signatures</span>
                              <span className="font-medium text-slate-900">{doc.progress}%</span>
                            </div>
                            <Progress value={doc.progress} className="h-2" />
                          </div>

                          <div className="space-y-2">
                            <p className="text-sm font-medium text-slate-900">Signataires:</p>
                            <div className="flex flex-wrap gap-2">
                              {doc.signers.map((signer, signerIndex) => (
                                <div
                                  key={signerIndex}
                                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg border ${
                                    signer.status === "signed"
                                      ? "bg-emerald-50 border-emerald-200"
                                      : "bg-amber-50 border-amber-200"
                                  }`}
                                >
                                  <Avatar className="h-6 w-6">
                                    <AvatarFallback className="text-xs">
                                      {signer.name
                                        .split(" ")
                                        .map((n) => n[0])
                                        .join("")}
                                    </AvatarFallback>
                                  </Avatar>
                                  <div>
                                    <p className="text-sm font-medium">{signer.name}</p>
                                    <p className="text-xs text-slate-600">{signer.role}</p>
                                  </div>
                                  {signer.status === "signed" ? (
                                    <CheckCircle className="h-4 w-4 text-emerald-600" />
                                  ) : (
                                    <Clock className="h-4 w-4 text-amber-600" />
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center space-x-2 ml-4">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Send className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Mail className="h-4 w-4" />
                          </Button>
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
                <CardTitle>Signatures terminées</CardTitle>
                <CardDescription>Historique des documents signés avec certificats</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <div className="space-y-0">
                  {completedSignatures.map((doc, index) => (
                    <div
                      key={doc.id}
                      className={`p-6 hover:bg-slate-50 transition-colors ${
                        index !== completedSignatures.length - 1 ? "border-b border-slate-100" : ""
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="font-semibold text-slate-900">{doc.title}</h3>
                            <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200">
                              <CheckCircle className="mr-1 h-3 w-3" />
                              Terminé
                            </Badge>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-slate-600 mb-4">
                            <div className="flex items-center space-x-2">
                              <FileText className="h-4 w-4" />
                              <span>{doc.type}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <User className="h-4 w-4" />
                              <span>Demandé par: {doc.requester}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Calendar className="h-4 w-4" />
                              <span>Terminé le: {doc.completedDate}</span>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <p className="text-sm font-medium text-slate-900">Signataires:</p>
                            <div className="flex flex-wrap gap-2">
                              {doc.signers.map((signer, signerIndex) => (
                                <div
                                  key={signerIndex}
                                  className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-emerald-50 border border-emerald-200"
                                >
                                  <Avatar className="h-6 w-6">
                                    <AvatarFallback className="text-xs">
                                      {signer.name
                                        .split(" ")
                                        .map((n) => n[0])
                                        .join("")}
                                    </AvatarFallback>
                                  </Avatar>
                                  <div>
                                    <p className="text-sm font-medium">{signer.name}</p>
                                    <p className="text-xs text-slate-600">Signé le {signer.signedAt}</p>
                                  </div>
                                  <CheckCircle className="h-4 w-4 text-emerald-600" />
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="mt-3 p-3 bg-slate-50 rounded-lg">
                            <div className="flex items-center space-x-2">
                              <Shield className="h-4 w-4 text-purple-600" />
                              <span className="text-sm font-medium">Certificat: {doc.certificateId}</span>
                              <Button variant="ghost" size="sm">
                                <Download className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center space-x-2 ml-4">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Download className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <History className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="certificates">
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Gestion des certificats</CardTitle>
                <CardDescription>Certificats numériques et autorités de certification</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Shield className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">Certificats sécurisés</h3>
                  <p className="text-slate-600">Gestion des certificats numériques à implémenter</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings">
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Paramètres de signature</CardTitle>
                <CardDescription>Configuration des options de signature électronique</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="font-semibold text-slate-900">Sécurité</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="two-factor">Authentification à deux facteurs</Label>
                        <Checkbox id="two-factor" defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label htmlFor="sms-verification">Vérification par SMS</Label>
                        <Checkbox id="sms-verification" />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label htmlFor="email-verification">Vérification par email</Label>
                        <Checkbox id="email-verification" defaultChecked />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h3 className="font-semibold text-slate-900">Notifications</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="email-notifications">Notifications par email</Label>
                        <Checkbox id="email-notifications" defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label htmlFor="push-notifications">Notifications push</Label>
                        <Checkbox id="push-notifications" />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label htmlFor="reminder-notifications">Rappels automatiques</Label>
                        <Checkbox id="reminder-notifications" defaultChecked />
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
