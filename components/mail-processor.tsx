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
  FileText,
  Upload,
  Download,
  Eye,
  MessageSquare,
  Share2,
  FileSignature,
  Printer,
  Archive,
  Clock,
  User,
  CheckCircle,
  Workflow,
  Scan,
  Paperclip,
  Send,
  Save,
  Plus,
} from "lucide-react"

interface MailProcessorProps {
  mailId?: string
}

export default function MailProcessor({ mailId }: MailProcessorProps) {
  const [activeTab, setActiveTab] = useState("details")
  const [isProcessing, setIsProcessing] = useState(false)
  const [comments, setComments] = useState([
    {
      id: 1,
      author: "Jean Martin",
      avatar: "JM",
      content: "Document reçu et vérifié. Prêt pour validation.",
      timestamp: "Il y a 2 heures",
      isInternal: true,
    },
    {
      id: 2,
      author: "Sophie Leroy",
      avatar: "SL",
      content: "Informations complémentaires demandées au client.",
      timestamp: "Il y a 1 heure",
      isInternal: false,
    },
  ])

  const [newComment, setNewComment] = useState("")
  const [attachments, setAttachments] = useState([
    { id: 1, name: "facture_2024_001234.pdf", size: "2.4 MB", type: "PDF" },
    { id: 2, name: "justificatif.jpg", size: "1.8 MB", type: "Image" },
  ])

  const workflowSteps = [
    { id: 1, name: "Réception", status: "completed", assignee: "Système", date: "29/12/2024 14:32" },
    { id: 2, name: "Classification", status: "completed", assignee: "Jean Martin", date: "29/12/2024 14:45" },
    { id: 3, name: "Traitement", status: "current", assignee: "Sophie Leroy", date: "En cours" },
    { id: 4, name: "Validation", status: "pending", assignee: "Pierre Durand", date: "En attente" },
    { id: 5, name: "Archivage", status: "pending", assignee: "Système", date: "En attente" },
  ]

  const handleAddComment = () => {
    if (newComment.trim()) {
      const comment = {
        id: comments.length + 1,
        author: "Admin Système",
        avatar: "AS",
        content: newComment,
        timestamp: "À l'instant",
        isInternal: true,
      }
      setComments([...comments, comment])
      setNewComment("")
    }
  }

  const getStepIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-5 w-5 text-emerald-600" />
      case "current":
        return <Clock className="h-5 w-5 text-blue-600" />
      default:
        return <div className="h-5 w-5 rounded-full border-2 border-slate-300" />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Traitement du courrier</h1>
              <p className="text-slate-600">Référence: LUV-2024-001234</p>
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="outline">
                <Eye className="mr-2 h-4 w-4" />
                Prévisualiser
              </Button>
              <Button variant="outline">
                <Printer className="mr-2 h-4 w-4" />
                Imprimer
              </Button>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                <Save className="mr-2 h-4 w-4" />
                Sauvegarder
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl">Demande de remboursement - Client ABC Corp</CardTitle>
                    <CardDescription>Reçu le 29 décembre 2024 à 14:32</CardDescription>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge className="bg-red-100 text-red-800 border-red-200">Haute priorité</Badge>
                    <Badge className="bg-blue-100 text-blue-800 border-blue-200">En cours</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="details">Détails</TabsTrigger>
                    <TabsTrigger value="workflow">Workflow</TabsTrigger>
                    <TabsTrigger value="attachments">Pièces jointes</TabsTrigger>
                    <TabsTrigger value="history">Historique</TabsTrigger>
                  </TabsList>

                  <TabsContent value="details" className="space-y-6 mt-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="sender">Expéditeur</Label>
                          <Input id="sender" value="Marie Dubois - client.abc@email.com" readOnly />
                        </div>
                        <div>
                          <Label htmlFor="category">Catégorie</Label>
                          <Select defaultValue="reclamation">
                            <SelectTrigger>
                              <SelectValue />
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
                          <Label htmlFor="priority">Priorité</Label>
                          <Select defaultValue="haute">
                            <SelectTrigger>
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
                          <Label htmlFor="assigned">Assigné à</Label>
                          <Select defaultValue="sophie">
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="jean">Jean Martin</SelectItem>
                              <SelectItem value="sophie">Sophie Leroy</SelectItem>
                              <SelectItem value="pierre">Pierre Durand</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="dueDate">Date d'échéance</Label>
                          <Input id="dueDate" type="date" defaultValue="2024-12-30" />
                        </div>
                        <div className="flex items-center space-x-2">
                          <Checkbox id="confidential" />
                          <Label htmlFor="confidential">Document confidentiel</Label>
                        </div>
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="description">Description / Notes</Label>
                      <Textarea
                        id="description"
                        placeholder="Ajouter des notes sur ce document..."
                        className="min-h-[120px]"
                        defaultValue="Client demande le remboursement de la facture n°2024-001234 suite à un défaut de conformité du produit livré."
                      />
                    </div>
                  </TabsContent>

                  <TabsContent value="workflow" className="mt-6">
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold">Étapes du workflow</h3>
                        <Button variant="outline" size="sm">
                          <Workflow className="mr-2 h-4 w-4" />
                          Modifier workflow
                        </Button>
                      </div>
                      <div className="space-y-4">
                        {workflowSteps.map((step, index) => (
                          <div key={step.id} className="flex items-center space-x-4 p-4 bg-slate-50 rounded-lg">
                            <div className="flex-shrink-0">{getStepIcon(step.status)}</div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <h4 className="font-medium text-slate-900">{step.name}</h4>
                                <span className="text-sm text-slate-600">{step.date}</span>
                              </div>
                              <p className="text-sm text-slate-600">Assigné à: {step.assignee}</p>
                            </div>
                            {step.status === "current" && <Button size="sm">Valider l'étape</Button>}
                          </div>
                        ))}
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="attachments" className="mt-6">
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold">Pièces jointes</h3>
                        <div className="flex items-center space-x-2">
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
                        {attachments.map((file) => (
                          <div
                            key={file.id}
                            className="flex items-center space-x-3 p-4 border border-slate-200 rounded-lg"
                          >
                            <div className="flex-shrink-0">
                              <FileText className="h-8 w-8 text-blue-600" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-slate-900 truncate">{file.name}</p>
                              <p className="text-sm text-slate-600">
                                {file.size} • {file.type}
                              </p>
                            </div>
                            <div className="flex items-center space-x-1">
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
                  </TabsContent>

                  <TabsContent value="history" className="mt-6">
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Historique des actions</h3>
                      <div className="space-y-3">
                        {[
                          { action: "Document créé", user: "Système", time: "29/12/2024 14:32", icon: Plus },
                          {
                            action: "Assigné à Sophie Leroy",
                            user: "Jean Martin",
                            time: "29/12/2024 14:45",
                            icon: User,
                          },
                          {
                            action: "Commentaire ajouté",
                            user: "Sophie Leroy",
                            time: "29/12/2024 15:30",
                            icon: MessageSquare,
                          },
                          {
                            action: "Pièce jointe ajoutée",
                            user: "Sophie Leroy",
                            time: "29/12/2024 16:15",
                            icon: Paperclip,
                          },
                        ].map((item, index) => (
                          <div key={index} className="flex items-center space-x-3 p-3 bg-slate-50 rounded-lg">
                            <item.icon className="h-4 w-4 text-slate-600" />
                            <div className="flex-1">
                              <p className="text-sm font-medium text-slate-900">{item.action}</p>
                              <p className="text-xs text-slate-600">
                                Par {item.user} • {item.time}
                              </p>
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
            {/* Actions rapides */}
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-lg">Actions rapides</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white">
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Valider le document
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <FileSignature className="mr-2 h-4 w-4" />
                  Demander signature
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Share2 className="mr-2 h-4 w-4" />
                  Transférer
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Archive className="mr-2 h-4 w-4" />
                  Archiver
                </Button>
              </CardContent>
            </Card>

            {/* Commentaires */}
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-lg">Commentaires</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {comments.map((comment) => (
                    <div key={comment.id} className="flex space-x-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="text-xs">{comment.avatar}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-1">
                          <p className="text-sm font-medium text-slate-900">{comment.author}</p>
                          <p className="text-xs text-slate-500">{comment.timestamp}</p>
                        </div>
                        <p className="text-sm text-slate-700">{comment.content}</p>
                        {comment.isInternal && (
                          <Badge variant="outline" className="mt-1 text-xs">
                            Interne
                          </Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="space-y-2">
                  <Textarea
                    placeholder="Ajouter un commentaire..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="min-h-[80px]"
                  />
                  <Button onClick={handleAddComment} size="sm" className="w-full">
                    <Send className="mr-2 h-4 w-4" />
                    Ajouter commentaire
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Informations système */}
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-lg">Informations</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">Créé le:</span>
                  <span className="font-medium">29/12/2024</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Modifié le:</span>
                  <span className="font-medium">29/12/2024</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Taille:</span>
                  <span className="font-medium">4.2 MB</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Format:</span>
                  <span className="font-medium">PDF + Images</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Statut:</span>
                  <Badge className="bg-blue-100 text-blue-800">En cours</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
