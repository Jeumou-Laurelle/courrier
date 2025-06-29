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
  Send,
  Plus,
  Search,
  Filter,
  Download,
  Upload,
  Eye,
  Edit,
  Archive,
  Clock,
  FileText,
  Printer,
  Share2,
  Tag,
  AlertCircle,
  CheckCircle,
  MoreHorizontal,
  ArrowLeft,
  FileSignature,
  Users,
  Zap,
} from "lucide-react"

export default function CourrierSortant() {
  const [selectedMail, setSelectedMail] = useState<number | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")

  const outgoingMails = [
    {
      id: 1,
      reference: "CS-2024-001234",
      subject: "Réponse à la demande de remboursement - ABC Corp",
      recipient: "Marie Dubois",
      recipientEmail: "marie.dubois@client-abc.com",
      company: "ABC Corporation",
      createdDate: "2024-12-29",
      sentDate: null,
      scheduledDate: "2024-12-30",
      priority: "Haute",
      status: "Brouillon",
      category: "Réponse",
      createdBy: "Sophie Leroy",
      approvedBy: null,
      hasAttachments: true,
      attachmentCount: 2,
      isConfidential: false,
      tags: ["Client VIP", "Remboursement"],
      description: "Réponse officielle concernant la demande de remboursement du client ABC Corp.",
      requiresSignature: true,
      deliveryMethod: "Email + Courrier",
      trackingEnabled: true,
    },
    {
      id: 2,
      reference: "CS-2024-001235",
      subject: "Contrat de partenariat - Version finale",
      recipient: "Cabinet Juridique Durand",
      recipientEmail: "contact@cabinet-durand.fr",
      company: "Cabinet Durand & Associés",
      createdDate: "2024-12-28",
      sentDate: "2024-12-29",
      scheduledDate: null,
      priority: "Haute",
      status: "Envoyé",
      category: "Contrat",
      createdBy: "Pierre Durand",
      approvedBy: "Directeur Général",
      hasAttachments: true,
      attachmentCount: 3,
      isConfidential: true,
      tags: ["Confidentiel", "Juridique", "Partenariat"],
      description: "Version finale du contrat de partenariat après révision des clauses.",
      requiresSignature: true,
      deliveryMethod: "Courrier recommandé",
      trackingEnabled: true,
    },
    {
      id: 3,
      reference: "CS-2024-001236",
      subject: "Invitation à la réunion annuelle des partenaires",
      recipient: "Tous les partenaires",
      recipientEmail: "multiple",
      company: "Partenaires multiples",
      createdDate: "2024-12-27",
      sentDate: "2024-12-28",
      scheduledDate: null,
      priority: "Normale",
      status: "Livré",
      category: "Invitation",
      createdBy: "Jean Martin",
      approvedBy: "Sophie Leroy",
      hasAttachments: true,
      attachmentCount: 1,
      isConfidential: false,
      tags: ["Événement", "Partenaires"],
      description: "Invitation officielle pour la réunion annuelle des partenaires prévue en janvier 2025.",
      requiresSignature: false,
      deliveryMethod: "Email",
      trackingEnabled: true,
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Brouillon":
        return "bg-gray-100 text-gray-800 border-gray-200"
      case "En attente validation":
        return "bg-amber-100 text-amber-800 border-amber-200"
      case "Validé":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "Envoyé":
        return "bg-green-100 text-green-800 border-green-200"
      case "Livré":
        return "bg-emerald-100 text-emerald-800 border-emerald-200"
      case "Échec":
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

  const filteredMails = outgoingMails.filter((mail) => {
    const matchesSearch =
      mail.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mail.recipient.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mail.reference.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = filterStatus === "all" || mail.status === filterStatus

    return matchesSearch && matchesStatus
  })

  if (selectedMail) {
    const mail = outgoingMails.find((m) => m.id === selectedMail)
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
                  <CardTitle>Détails du courrier sortant</CardTitle>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="details" className="space-y-6">
                    <TabsList className="grid w-full grid-cols-5">
                      <TabsTrigger value="details">Informations</TabsTrigger>
                      <TabsTrigger value="content">Contenu</TabsTrigger>
                      <TabsTrigger value="recipients">Destinataires</TabsTrigger>
                      <TabsTrigger value="attachments">Pièces jointes</TabsTrigger>
                      <TabsTrigger value="tracking">Suivi</TabsTrigger>
                    </TabsList>

                    <TabsContent value="details" className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <div>
                            <Label>Destinataire principal</Label>
                            <div className="mt-1 p-3 bg-slate-50 rounded-lg">
                              <p className="font-medium">{mail.recipient}</p>
                              <p className="text-sm text-slate-600">{mail.recipientEmail}</p>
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
                                <SelectItem value="réponse">Réponse</SelectItem>
                                <SelectItem value="contrat">Contrat</SelectItem>
                                <SelectItem value="invitation">Invitation</SelectItem>
                                <SelectItem value="notification">Notification</SelectItem>
                                <SelectItem value="rapport">Rapport</SelectItem>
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
                            <Label>Mode de livraison</Label>
                            <Select defaultValue={mail.deliveryMethod.toLowerCase().replace(" + ", "-")}>
                              <SelectTrigger className="mt-1">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="email">Email uniquement</SelectItem>
                                <SelectItem value="courrier">Courrier postal</SelectItem>
                                <SelectItem value="email-courrier">Email + Courrier</SelectItem>
                                <SelectItem value="recommandé">Courrier recommandé</SelectItem>
                                <SelectItem value="express">Livraison express</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label>Date d'envoi programmée</Label>
                            <Input
                              type="datetime-local"
                              defaultValue={mail.scheduledDate ? `${mail.scheduledDate}T09:00` : ""}
                              className="mt-1"
                            />
                          </div>
                          <div className="space-y-3">
                            <div className="flex items-center space-x-2">
                              <Checkbox id="signature" defaultChecked={mail.requiresSignature} />
                              <Label htmlFor="signature">Signature requise</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Checkbox id="tracking" defaultChecked={mail.trackingEnabled} />
                              <Label htmlFor="tracking">Suivi activé</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Checkbox id="confidential" defaultChecked={mail.isConfidential} />
                              <Label htmlFor="confidential">Document confidentiel</Label>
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
                    </TabsContent>

                    <TabsContent value="content" className="space-y-6">
                      <div>
                        <Label>Objet</Label>
                        <Input className="mt-2" defaultValue={mail.subject} />
                      </div>
                      <div>
                        <Label>Corps du message</Label>
                        <Textarea
                          className="mt-2 min-h-[300px]"
                          defaultValue={mail.description}
                          placeholder="Rédigez votre message..."
                        />
                      </div>
                      <div>
                        <Label>Signature automatique</Label>
                        <Select defaultValue="standard">
                          <SelectTrigger className="mt-2">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="standard">Signature standard</SelectItem>
                            <SelectItem value="direction">Signature direction</SelectItem>
                            <SelectItem value="juridique">Signature juridique</SelectItem>
                            <SelectItem value="none">Aucune signature</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </TabsContent>

                    <TabsContent value="recipients" className="space-y-6">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold">Liste des destinataires</h3>
                        <Button variant="outline" size="sm">
                          <Plus className="mr-2 h-4 w-4" />
                          Ajouter destinataire
                        </Button>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center space-x-3 p-4 border border-slate-200 rounded-lg">
                          <Avatar className="h-10 w-10">
                            <AvatarFallback>MD</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <p className="font-medium">{mail.recipient}</p>
                            <p className="text-sm text-slate-600">{mail.recipientEmail}</p>
                            <p className="text-sm text-slate-600">{mail.company}</p>
                          </div>
                          <Badge variant="outline">Principal</Badge>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      <div>
                        <Label>Copie (CC)</Label>
                        <Input className="mt-2" placeholder="Ajouter des destinataires en copie..." />
                      </div>
                      <div>
                        <Label>Copie cachée (BCC)</Label>
                        <Input className="mt-2" placeholder="Ajouter des destinataires en copie cachée..." />
                      </div>
                    </TabsContent>

                    <TabsContent value="attachments" className="space-y-6">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold">Pièces jointes ({mail.attachmentCount})</h3>
                        <Button variant="outline" size="sm">
                          <Upload className="mr-2 h-4 w-4" />
                          Ajouter fichier
                        </Button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                          { name: "reponse_officielle.pdf", size: "1.2 MB", type: "PDF" },
                          { name: "conditions_remboursement.docx", size: "456 KB", type: "Document" },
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

                    <TabsContent value="tracking" className="space-y-6">
                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Historique de livraison</h3>

                        <div className="space-y-3">
                          {[
                            {
                              status: "Créé",
                              date: "29/12/2024 10:30",
                              description: "Courrier créé par Sophie Leroy",
                              icon: FileText,
                            },
                            {
                              status: "En attente validation",
                              date: "29/12/2024 11:15",
                              description: "Envoyé pour validation",
                              icon: Clock,
                            },
                            {
                              status: "Validé",
                              date: "29/12/2024 14:20",
                              description: "Validé par Pierre Durand",
                              icon: CheckCircle,
                            },
                          ].map((item, index) => (
                            <div key={index} className="flex items-center space-x-3 p-3 bg-slate-50 rounded-lg">
                              <item.icon className="h-5 w-5 text-blue-600" />
                              <div className="flex-1">
                                <p className="font-medium">{item.status}</p>
                                <p className="text-sm text-slate-600">{item.description}</p>
                              </div>
                              <span className="text-sm text-slate-500">{item.date}</span>
                            </div>
                          ))}
                        </div>

                        {mail.trackingEnabled && (
                          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                            <div className="flex items-center space-x-2 mb-2">
                              <Zap className="h-5 w-5 text-blue-600" />
                              <h4 className="font-semibold text-blue-900">Suivi en temps réel activé</h4>
                            </div>
                            <p className="text-sm text-blue-700">
                              Vous recevrez des notifications automatiques à chaque étape de la livraison.
                            </p>
                          </div>
                        )}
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
                  {mail.status === "Brouillon" && (
                    <>
                      <Button className="w-full justify-start bg-gradient-to-r from-green-600 to-green-700">
                        <Send className="mr-2 h-4 w-4" />
                        Envoyer maintenant
                      </Button>
                      <Button variant="outline" className="w-full justify-start bg-transparent">
                        <Clock className="mr-2 h-4 w-4" />
                        Programmer l'envoi
                      </Button>
                    </>
                  )}
                  {mail.requiresSignature && (
                    <Button variant="outline" className="w-full justify-start bg-transparent">
                      <FileSignature className="mr-2 h-4 w-4" />
                      Demander signature
                    </Button>
                  )}
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Share2 className="mr-2 h-4 w-4" />
                    Partager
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
                    <span className="text-slate-600">Créé le:</span>
                    <span className="font-medium">{mail.createdDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Créé par:</span>
                    <span className="font-medium">{mail.createdBy}</span>
                  </div>
                  {mail.approvedBy && (
                    <div className="flex justify-between">
                      <span className="text-slate-600">Validé par:</span>
                      <span className="font-medium">{mail.approvedBy}</span>
                    </div>
                  )}
                  {mail.sentDate && (
                    <div className="flex justify-between">
                      <span className="text-slate-600">Envoyé le:</span>
                      <span className="font-medium">{mail.sentDate}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-slate-600">Pièces jointes:</span>
                    <span className="font-medium">{mail.attachmentCount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Mode de livraison:</span>
                    <span className="font-medium">{mail.deliveryMethod}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Validation */}
              {mail.status === "Brouillon" && (
                <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle>Validation</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label>Validateur</Label>
                      <Select>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Sélectionner un validateur" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pierre-durand">Pierre Durand</SelectItem>
                          <SelectItem value="directeur-general">Directeur Général</SelectItem>
                          <SelectItem value="responsable-juridique">Responsable Juridique</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <Button variant="outline" className="w-full bg-transparent">
                      <Users className="mr-2 h-4 w-4" />
                      Envoyer pour validation
                    </Button>
                  </CardContent>
                </Card>
              )}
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
              <h1 className="text-3xl font-bold text-slate-900">Courrier Sortant</h1>
              <p className="text-slate-600">Création et gestion des courriers à envoyer</p>
            </div>
            <div className="flex items-center space-x-3">
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700">
                    <Plus className="mr-2 h-4 w-4" />
                    Nouveau courrier
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-3xl">
                  <DialogHeader>
                    <DialogTitle>Créer un nouveau courrier sortant</DialogTitle>
                    <DialogDescription>Rédiger et configurer un nouveau courrier à envoyer</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-6 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Objet</Label>
                        <Input placeholder="Objet du courrier..." />
                      </div>
                      <div>
                        <Label>Destinataire principal</Label>
                        <Input placeholder="Nom du destinataire..." />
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
                            <SelectItem value="reponse">Réponse</SelectItem>
                            <SelectItem value="contrat">Contrat</SelectItem>
                            <SelectItem value="invitation">Invitation</SelectItem>
                            <SelectItem value="notification">Notification</SelectItem>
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
                        <Label>Mode de livraison</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionner..." />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="email">Email</SelectItem>
                            <SelectItem value="courrier">Courrier postal</SelectItem>
                            <SelectItem value="recommande">Recommandé</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div>
                      <Label>Message</Label>
                      <Textarea placeholder="Rédigez votre message..." className="min-h-[120px]" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="signature-new" />
                        <Label htmlFor="signature-new">Signature requise</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="tracking-new" />
                        <Label htmlFor="tracking-new">Suivi activé</Label>
                      </div>
                    </div>
                    <div className="flex justify-end space-x-2">
                      <Button variant="outline">Sauvegarder brouillon</Button>
                      <Button>Créer et envoyer</Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
              <Button variant="outline">
                <Upload className="mr-2 h-4 w-4" />
                Importer modèle
              </Button>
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
              <CardTitle className="text-sm font-medium text-slate-600">Brouillons</CardTitle>
              <Edit className="h-4 w-4 text-gray-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">5</div>
              <p className="text-xs text-slate-600 mt-1">En cours de rédaction</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">En attente</CardTitle>
              <Clock className="h-4 w-4 text-amber-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">8</div>
              <p className="text-xs text-slate-600 mt-1">Validation requise</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Envoyés</CardTitle>
              <Send className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">42</div>
              <p className="text-xs text-slate-600 mt-1">Ce mois-ci</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Livrés</CardTitle>
              <CheckCircle className="h-4 w-4 text-emerald-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">38</div>
              <p className="text-xs text-slate-600 mt-1">Confirmés</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm mb-8">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4 mb-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                <Input
                  placeholder="Rechercher par objet, destinataire, référence..."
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
                  <SelectItem value="Brouillon">Brouillon</SelectItem>
                  <SelectItem value="En attente validation">En attente validation</SelectItem>
                  <SelectItem value="Validé">Validé</SelectItem>
                  <SelectItem value="Envoyé">Envoyé</SelectItem>
                  <SelectItem value="Livré">Livré</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Filter className="mr-2 h-4 w-4" />
                Plus de filtres
              </Button>
            </div>

            <div className="flex items-center space-x-2 text-sm text-slate-600">
              <span>{filteredMails.length} courrier(s) trouvé(s)</span>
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

        {/* Mail List */}
        <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Liste des courriers sortants</CardTitle>
            <CardDescription>Cliquez sur un courrier pour le consulter en détail</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Référence</TableHead>
                  <TableHead>Objet</TableHead>
                  <TableHead>Destinataire</TableHead>
                  <TableHead>Créé le</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead>Priorité</TableHead>
                  <TableHead>Créé par</TableHead>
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
                        {mail.requiresSignature && <FileSignature className="h-4 w-4 text-orange-600" />}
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
                        <p className="font-medium">{mail.recipient}</p>
                        <p className="text-sm text-slate-600">{mail.company}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p>{mail.createdDate}</p>
                        <p className="text-sm text-slate-600">par {mail.createdBy}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={getStatusColor(mail.status)}>
                        {mail.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={getPriorityColor(mail.priority)}>
                        {mail.priority}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <Avatar className="h-6 w-6">
                          <AvatarFallback className="text-xs">
                            {mail.createdBy
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-sm">{mail.createdBy}</span>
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
                        {mail.status === "Brouillon" && (
                          <Button variant="ghost" size="sm" onClick={(e) => e.stopPropagation()}>
                            <Send className="h-4 w-4" />
                          </Button>
                        )}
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
