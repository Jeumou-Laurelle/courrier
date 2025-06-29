"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Send,
  Upload,
  FileText,
  Users,
  Plus,
  X,
  Eye,
  Save,
  Clock,
  Paperclip,
  ImageIcon,
  FileSpreadsheet,
  Presentation,
  Edit3,
  Download,
  Scan,
  Mail,
  Building,
  Globe,
  Tag,
  Calendar,
  AlertCircle,
} from "lucide-react"
import type { MailingList, Contact } from "./mailing-lists"

interface Attachment {
  id: string
  name: string
  size: string
  type: string
  url?: string
}

interface MailData {
  subject: string
  recipients: Contact[]
  mailingLists: MailingList[]
  priority: string
  category: string
  scheduledDate?: string
  content: {
    type: "file" | "editor"
    file?: File
    editorContent?: string
    documentType?: "word" | "excel" | "powerpoint"
  }
  attachments: Attachment[]
  isConfidential: boolean
  requiresSignature: boolean
  deliveryMethod: string
}

export function MailComposer() {
  const [mailData, setMailData] = useState<MailData>({
    subject: "",
    recipients: [],
    mailingLists: [],
    priority: "normale",
    category: "general",
    content: { type: "editor", editorContent: "" },
    attachments: [],
    isConfidential: false,
    requiresSignature: false,
    deliveryMethod: "email",
  })

  const [showRecipientSelector, setShowRecipientSelector] = useState(false)
  const [showEditor, setShowEditor] = useState(false)
  const [editorType, setEditorType] = useState<"word" | "excel" | "powerpoint">("word")
  const fileInputRef = useRef<HTMLInputElement>(null)
  const attachmentInputRef = useRef<HTMLInputElement>(null)

  // Données de démonstration
  const availableContacts: Contact[] = [
    {
      id: "1",
      name: "Pierre Durand",
      email: "pierre.durand@luvvix.com",
      department: "Direction",
      role: "Directeur Général",
      isExternal: false,
    },
    {
      id: "2",
      name: "Marie Dubois",
      email: "marie.dubois@luvvix.com",
      department: "Direction",
      role: "Directrice Adjointe",
      isExternal: false,
    },
    {
      id: "3",
      name: "Cabinet Juridique Durand",
      email: "contact@cabinet-durand.fr",
      department: "Externe",
      role: "Partenaire",
      company: "Cabinet Durand & Associés",
      isExternal: true,
    },
  ]

  const availableMailingLists: MailingList[] = [
    {
      id: "1",
      name: "Direction Générale",
      description: "Membres de la direction générale",
      contacts: availableContacts.slice(0, 2),
      isPublic: true,
      createdBy: "admin",
      createdAt: "2024-12-01",
      category: "Direction",
    },
    {
      id: "2",
      name: "Partenaires Externes",
      description: "Contacts externes et partenaires",
      contacts: [availableContacts[2]],
      isPublic: false,
      createdBy: "manager",
      createdAt: "2024-12-15",
      category: "Externe",
    },
  ]

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setMailData({
        ...mailData,
        content: { type: "file", file },
      })
    }
  }

  const handleAttachmentUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (files) {
      const newAttachments: Attachment[] = Array.from(files).map((file) => ({
        id: Date.now().toString() + Math.random(),
        name: file.name,
        size: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
        type: file.type,
      }))
      setMailData({
        ...mailData,
        attachments: [...mailData.attachments, ...newAttachments],
      })
    }
  }

  const removeAttachment = (attachmentId: string) => {
    setMailData({
      ...mailData,
      attachments: mailData.attachments.filter((att) => att.id !== attachmentId),
    })
  }

  const addRecipient = (contact: Contact) => {
    if (!mailData.recipients.find((r) => r.id === contact.id)) {
      setMailData({
        ...mailData,
        recipients: [...mailData.recipients, contact],
      })
    }
  }

  const removeRecipient = (contactId: string) => {
    setMailData({
      ...mailData,
      recipients: mailData.recipients.filter((r) => r.id !== contactId),
    })
  }

  const addMailingList = (list: MailingList) => {
    if (!mailData.mailingLists.find((l) => l.id === list.id)) {
      setMailData({
        ...mailData,
        mailingLists: [...mailData.mailingLists, list],
      })
    }
  }

  const removeMailingList = (listId: string) => {
    setMailData({
      ...mailData,
      mailingLists: mailData.mailingLists.filter((l) => l.id !== listId),
    })
  }

  const getFileIcon = (type: string) => {
    if (type.includes("pdf")) return <FileText className="h-4 w-4 text-red-600" />
    if (type.includes("image")) return <ImageIcon className="h-4 w-4 text-blue-600" />
    if (type.includes("spreadsheet") || type.includes("excel"))
      return <FileSpreadsheet className="h-4 w-4 text-green-600" />
    if (type.includes("presentation") || type.includes("powerpoint"))
      return <Presentation className="h-4 w-4 text-orange-600" />
    return <FileText className="h-4 w-4 text-slate-600" />
  }

  const totalRecipients =
    mailData.recipients.length + mailData.mailingLists.reduce((acc, list) => acc + list.contacts.length, 0)

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Nouveau Courrier</h1>
          <p className="text-slate-600">Créez et envoyez un nouveau courrier</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline">
            <Save className="mr-2 h-4 w-4" />
            Brouillon
          </Button>
          <Button variant="outline">
            <Clock className="mr-2 h-4 w-4" />
            Programmer
          </Button>
          <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
            <Send className="mr-2 h-4 w-4" />
            Envoyer
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Formulaire principal */}
        <div className="lg:col-span-2 space-y-6">
          {/* Informations de base */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Informations du courrier</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Objet *</Label>
                <Input
                  value={mailData.subject}
                  onChange={(e) => setMailData({ ...mailData, subject: e.target.value })}
                  placeholder="Objet du courrier..."
                  className="mt-1"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Priorité</Label>
                  <Select
                    value={mailData.priority}
                    onValueChange={(value) => setMailData({ ...mailData, priority: value })}
                  >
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
                <div>
                  <Label>Catégorie</Label>
                  <Select
                    value={mailData.category}
                    onValueChange={(value) => setMailData({ ...mailData, category: value })}
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">Général</SelectItem>
                      <SelectItem value="contrat">Contrat</SelectItem>
                      <SelectItem value="facture">Facture</SelectItem>
                      <SelectItem value="rh">Ressources Humaines</SelectItem>
                      <SelectItem value="juridique">Juridique</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Mode de livraison</Label>
                  <Select
                    value={mailData.deliveryMethod}
                    onValueChange={(value) => setMailData({ ...mailData, deliveryMethod: value })}
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="email">Email uniquement</SelectItem>
                      <SelectItem value="courrier">Courrier postal</SelectItem>
                      <SelectItem value="email-courrier">Email + Courrier</SelectItem>
                      <SelectItem value="recommande">Courrier recommandé</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Envoi programmé</Label>
                  <Input
                    type="datetime-local"
                    value={mailData.scheduledDate || ""}
                    onChange={(e) => setMailData({ ...mailData, scheduledDate: e.target.value })}
                    className="mt-1"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="confidential"
                    checked={mailData.isConfidential}
                    onCheckedChange={(checked) => setMailData({ ...mailData, isConfidential: checked as boolean })}
                  />
                  <Label htmlFor="confidential">Document confidentiel</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="signature"
                    checked={mailData.requiresSignature}
                    onCheckedChange={(checked) => setMailData({ ...mailData, requiresSignature: checked as boolean })}
                  />
                  <Label htmlFor="signature">Signature électronique requise</Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contenu du courrier */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Contenu du courrier</CardTitle>
              <CardDescription>
                Choisissez un fichier existant ou créez le contenu avec l'éditeur intégré
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs
                value={mailData.content.type}
                onValueChange={(value) =>
                  setMailData({ ...mailData, content: { ...mailData.content, type: value as "file" | "editor" } })
                }
              >
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="file">Fichier existant</TabsTrigger>
                  <TabsTrigger value="editor">Éditeur intégré</TabsTrigger>
                </TabsList>

                <TabsContent value="file" className="space-y-4">
                  <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center">
                    {mailData.content.file ? (
                      <div className="space-y-4">
                        <div className="flex items-center justify-center space-x-2">
                          {getFileIcon(mailData.content.file.type)}
                          <span className="font-medium">{mailData.content.file.name}</span>
                        </div>
                        <p className="text-sm text-slate-600">
                          {(mailData.content.file.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                        <div className="flex justify-center space-x-2">
                          <Button variant="outline" size="sm">
                            <Eye className="mr-2 h-4 w-4" />
                            Prévisualiser
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setMailData({ ...mailData, content: { type: "file" } })}
                          >
                            <X className="mr-2 h-4 w-4" />
                            Supprimer
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <Upload className="h-12 w-12 text-slate-400 mx-auto" />
                        <div>
                          <p className="text-lg font-medium text-slate-900">Sélectionnez le contenu principal</p>
                          <p className="text-slate-600">PDF, Word, Excel, PowerPoint ou image</p>
                        </div>
                        <div className="flex justify-center space-x-2">
                          <Button onClick={() => fileInputRef.current?.click()}>
                            <Upload className="mr-2 h-4 w-4" />
                            Choisir un fichier
                          </Button>
                          <Button variant="outline">
                            <Scan className="mr-2 h-4 w-4" />
                            Scanner
                          </Button>
                        </div>
                        <input
                          ref={fileInputRef}
                          type="file"
                          onChange={handleFileUpload}
                          accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.jpg,.jpeg,.png"
                          className="hidden"
                        />
                      </div>
                    )}
                  </div>
                </TabsContent>

                <TabsContent value="editor" className="space-y-4">
                  <div className="flex items-center space-x-2 mb-4">
                    <Label>Type de document:</Label>
                    <Select value={editorType} onValueChange={(value) => setEditorType(value as typeof editorType)}>
                      <SelectTrigger className="w-48">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="word">
                          <div className="flex items-center space-x-2">
                            <FileText className="h-4 w-4 text-blue-600" />
                            <span>Document Word</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="excel">
                          <div className="flex items-center space-x-2">
                            <FileSpreadsheet className="h-4 w-4 text-green-600" />
                            <span>Feuille Excel</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="powerpoint">
                          <div className="flex items-center space-x-2">
                            <Presentation className="h-4 w-4 text-orange-600" />
                            <span>Présentation PowerPoint</span>
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <Dialog open={showEditor} onOpenChange={setShowEditor}>
                      <DialogTrigger asChild>
                        <Button>
                          <Edit3 className="mr-2 h-4 w-4" />
                          Ouvrir l'éditeur
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-6xl h-[80vh]">
                        <DialogHeader>
                          <DialogTitle>
                            Éditeur {editorType === "word" ? "Word" : editorType === "excel" ? "Excel" : "PowerPoint"}
                          </DialogTitle>
                          <DialogDescription>
                            Créez ou modifiez votre document directement dans l'application
                          </DialogDescription>
                        </DialogHeader>
                        <div className="flex-1 bg-white border rounded-lg p-4">
                          {editorType === "word" && (
                            <div className="space-y-4">
                              <div className="flex items-center space-x-2 border-b pb-2">
                                <Button variant="outline" size="sm">
                                  Gras
                                </Button>
                                <Button variant="outline" size="sm">
                                  Italique
                                </Button>
                                <Button variant="outline" size="sm">
                                  Souligné
                                </Button>
                                <div className="border-l mx-2 h-6"></div>
                                <Button variant="outline" size="sm">
                                  Liste
                                </Button>
                                <Button variant="outline" size="sm">
                                  Tableau
                                </Button>
                              </div>
                              <Textarea
                                placeholder="Rédigez votre document ici..."
                                className="min-h-[400px] border-0 resize-none focus:ring-0"
                                value={mailData.content.editorContent || ""}
                                onChange={(e) =>
                                  setMailData({
                                    ...mailData,
                                    content: { ...mailData.content, editorContent: e.target.value },
                                  })
                                }
                              />
                            </div>
                          )}
                          {editorType === "excel" && (
                            <div className="space-y-4">
                              <p className="text-center text-slate-500 py-20">
                                Interface Excel simulée - Fonctionnalité à implémenter
                              </p>
                            </div>
                          )}
                          {editorType === "powerpoint" && (
                            <div className="space-y-4">
                              <p className="text-center text-slate-500 py-20">
                                Interface PowerPoint simulée - Fonctionnalité à implémenter
                              </p>
                            </div>
                          )}
                        </div>
                        <div className="flex justify-end space-x-2">
                          <Button variant="outline" onClick={() => setShowEditor(false)}>
                            Fermer
                          </Button>
                          <Button onClick={() => setShowEditor(false)}>
                            <Save className="mr-2 h-4 w-4" />
                            Sauvegarder
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>

                  {mailData.content.editorContent && (
                    <div className="border rounded-lg p-4 bg-slate-50">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-slate-700">Aperçu du contenu:</span>
                        <Button variant="ghost" size="sm" onClick={() => setShowEditor(true)}>
                          <Edit3 className="h-4 w-4" />
                        </Button>
                      </div>
                      <p className="text-sm text-slate-600 line-clamp-3">{mailData.content.editorContent}</p>
                    </div>
                  )}
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Pièces jointes */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Pièces jointes</CardTitle>
                  <CardDescription>
                    Fichiers supplémentaires à joindre au courrier (différent du contenu principal)
                  </CardDescription>
                </div>
                <Button variant="outline" onClick={() => attachmentInputRef.current?.click()}>
                  <Paperclip className="mr-2 h-4 w-4" />
                  Ajouter
                </Button>
                <input
                  ref={attachmentInputRef}
                  type="file"
                  multiple
                  onChange={handleAttachmentUpload}
                  className="hidden"
                />
              </div>
            </CardHeader>
            <CardContent>
              {mailData.attachments.length === 0 ? (
                <div className="text-center py-8 text-slate-500">
                  <Paperclip className="h-12 w-12 mx-auto mb-2 text-slate-300" />
                  <p>Aucune pièce jointe</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {mailData.attachments.map((attachment) => (
                    <div
                      key={attachment.id}
                      className="flex items-center justify-between p-3 border border-slate-200 rounded-lg"
                    >
                      <div className="flex items-center space-x-3">
                        {getFileIcon(attachment.type)}
                        <div>
                          <p className="font-medium text-slate-900">{attachment.name}</p>
                          <p className="text-sm text-slate-600">{attachment.size}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => removeAttachment(attachment.id)}>
                          <X className="h-4 w-4 text-red-500" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar - Destinataires */}
        <div className="space-y-6">
          {/* Destinataires */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center space-x-2">
                  <Users className="h-5 w-5" />
                  <span>Destinataires</span>
                </CardTitle>
                <Badge className="bg-blue-100 text-blue-800">{totalRecipients}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <Dialog open={showRecipientSelector} onOpenChange={setShowRecipientSelector}>
                <DialogTrigger asChild>
                  <Button variant="outline" className="w-full bg-transparent">
                    <Plus className="mr-2 h-4 w-4" />
                    Ajouter destinataires
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl">
                  <DialogHeader>
                    <DialogTitle>Sélectionner les destinataires</DialogTitle>
                    <DialogDescription>
                      Choisissez des contacts individuels ou des listes de diffusion
                    </DialogDescription>
                  </DialogHeader>
                  <Tabs defaultValue="contacts" className="space-y-4">
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="contacts">Contacts individuels</TabsTrigger>
                      <TabsTrigger value="lists">Listes de diffusion</TabsTrigger>
                    </TabsList>

                    <TabsContent value="contacts" className="space-y-4">
                      <div className="max-h-96 overflow-y-auto space-y-2">
                        {availableContacts.map((contact) => (
                          <div
                            key={contact.id}
                            className="flex items-center justify-between p-3 border border-slate-200 rounded-lg hover:bg-slate-50"
                          >
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                                <span className="text-xs font-bold text-white">
                                  {contact.name
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </span>
                              </div>
                              <div>
                                <div className="flex items-center space-x-2">
                                  <p className="font-medium text-slate-900">{contact.name}</p>
                                  {contact.isExternal && (
                                    <Badge variant="outline" className="text-xs">
                                      <Globe className="mr-1 h-2 w-2" />
                                      Externe
                                    </Badge>
                                  )}
                                </div>
                                <p className="text-sm text-slate-600">{contact.email}</p>
                                <p className="text-xs text-slate-500">
                                  {contact.department} • {contact.role}
                                </p>
                              </div>
                            </div>
                            <Button
                              variant={mailData.recipients.find((r) => r.id === contact.id) ? "default" : "outline"}
                              size="sm"
                              onClick={() => {
                                if (mailData.recipients.find((r) => r.id === contact.id)) {
                                  removeRecipient(contact.id)
                                } else {
                                  addRecipient(contact)
                                }
                              }}
                            >
                              {mailData.recipients.find((r) => r.id === contact.id) ? "Retiré" : "Ajouter"}
                            </Button>
                          </div>
                        ))}
                      </div>
                    </TabsContent>

                    <TabsContent value="lists" className="space-y-4">
                      <div className="max-h-96 overflow-y-auto space-y-2">
                        {availableMailingLists.map((list) => (
                          <div
                            key={list.id}
                            className="flex items-center justify-between p-3 border border-slate-200 rounded-lg hover:bg-slate-50"
                          >
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-blue-600 rounded-full flex items-center justify-center">
                                <Users className="h-4 w-4 text-white" />
                              </div>
                              <div>
                                <div className="flex items-center space-x-2">
                                  <p className="font-medium text-slate-900">{list.name}</p>
                                  <Badge variant="outline" className="text-xs">
                                    <Tag className="mr-1 h-2 w-2" />
                                    {list.category}
                                  </Badge>
                                  {list.isPublic ? (
                                    <Badge className="bg-green-100 text-green-800 text-xs">
                                      <Globe className="mr-1 h-2 w-2" />
                                      Publique
                                    </Badge>
                                  ) : (
                                    <Badge className="bg-orange-100 text-orange-800 text-xs">Privée</Badge>
                                  )}
                                </div>
                                <p className="text-sm text-slate-600">{list.description}</p>
                                <p className="text-xs text-slate-500">{list.contacts.length} contact(s)</p>
                              </div>
                            </div>
                            <Button
                              variant={mailData.mailingLists.find((l) => l.id === list.id) ? "default" : "outline"}
                              size="sm"
                              onClick={() => {
                                if (mailData.mailingLists.find((l) => l.id === list.id)) {
                                  removeMailingList(list.id)
                                } else {
                                  addMailingList(list)
                                }
                              }}
                            >
                              {mailData.mailingLists.find((l) => l.id === list.id) ? "Retiré" : "Ajouter"}
                            </Button>
                          </div>
                        ))}
                      </div>
                    </TabsContent>
                  </Tabs>
                  <div className="flex justify-end">
                    <Button onClick={() => setShowRecipientSelector(false)}>Fermer</Button>
                  </div>
                </DialogContent>
              </Dialog>

              {/* Destinataires sélectionnés */}
              <div className="space-y-3">
                <h4 className="text-sm font-medium text-slate-700">Contacts individuels:</h4>
                {mailData.recipients.length === 0 ? (
                  <p className="text-sm text-slate-500">Aucun contact sélectionné</p>
                ) : (
                  <div className="space-y-2">
                    {mailData.recipients.map((recipient) => (
                      <div key={recipient.id} className="flex items-center justify-between p-2 bg-slate-50 rounded-lg">
                        <div className="flex items-center space-x-2">
                          <Mail className="h-3 w-3 text-slate-400" />
                          <div>
                            <p className="text-sm font-medium text-slate-900">{recipient.name}</p>
                            <p className="text-xs text-slate-600">{recipient.email}</p>
                          </div>
                          {recipient.isExternal && (
                            <Badge variant="outline" className="text-xs">
                              <Building className="mr-1 h-2 w-2" />
                              Ext
                            </Badge>
                          )}
                        </div>
                        <Button variant="ghost" size="sm" onClick={() => removeRecipient(recipient.id)}>
                          <X className="h-3 w-3 text-red-500" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <h4 className="text-sm font-medium text-slate-700">Listes de diffusion:</h4>
                {mailData.mailingLists.length === 0 ? (
                  <p className="text-sm text-slate-500">Aucune liste sélectionnée</p>
                ) : (
                  <div className="space-y-2">
                    {mailData.mailingLists.map((list) => (
                      <div key={list.id} className="flex items-center justify-between p-2 bg-slate-50 rounded-lg">
                        <div className="flex items-center space-x-2">
                          <Users className="h-3 w-3 text-slate-400" />
                          <div>
                            <p className="text-sm font-medium text-slate-900">{list.name}</p>
                            <p className="text-xs text-slate-600">{list.contacts.length} contact(s)</p>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm" onClick={() => removeMailingList(list.id)}>
                          <X className="h-3 w-3 text-red-500" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {totalRecipients > 0 && (
                <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-center space-x-2">
                    <AlertCircle className="h-4 w-4 text-blue-600" />
                    <span className="text-sm font-medium text-blue-900">Total: {totalRecipients} destinataire(s)</span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Résumé */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Résumé</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Objet:</span>
                <span className="font-medium text-right max-w-32 truncate">{mailData.subject || "Non défini"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Priorité:</span>
                <Badge
                  className={
                    mailData.priority === "urgente"
                      ? "bg-red-100 text-red-800"
                      : mailData.priority === "haute"
                        ? "bg-orange-100 text-orange-800"
                        : mailData.priority === "normale"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-slate-100 text-slate-800"
                  }
                >
                  {mailData.priority}
                </Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Destinataires:</span>
                <span className="font-medium">{totalRecipients}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Contenu:</span>
                <span className="font-medium">
                  {mailData.content.type === "file"
                    ? mailData.content.file
                      ? "Fichier"
                      : "Non défini"
                    : mailData.content.editorContent
                      ? "Éditeur"
                      : "Non défini"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Pièces jointes:</span>
                <span className="font-medium">{mailData.attachments.length}</span>
              </div>
              {mailData.scheduledDate && (
                <div className="flex justify-between">
                  <span className="text-slate-600">Programmé:</span>
                  <span className="font-medium">
                    <Calendar className="inline h-3 w-3 mr-1" />
                    {new Date(mailData.scheduledDate).toLocaleDateString()}
                  </span>
                </div>
              )}
              {mailData.isConfidential && (
                <div className="flex items-center space-x-2 text-purple-700">
                  <AlertCircle className="h-3 w-3" />
                  <span className="text-xs">Document confidentiel</span>
                </div>
              )}
              {mailData.requiresSignature && (
                <div className="flex items-center space-x-2 text-orange-700">
                  <Edit3 className="h-3 w-3" />
                  <span className="text-xs">Signature requise</span>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
