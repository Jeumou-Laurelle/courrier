"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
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
import {
  Send,
  Plus,
  Upload,
  FileText,
  Users,
  Paperclip,
  Eye,
  Edit3,
  Save,
  X,
  Globe,
  Lock,
  Calendar,
  AlertCircle,
} from "lucide-react"
import { MailingListSelector } from "@/components/mailing-lists"

interface Recipient {
  id: number
  name: string
  email: string
  company?: string
  type: "individual" | "list"
}

interface Attachment {
  id: number
  name: string
  size: string
  type: string
  url?: string
}

interface MailingList {
  id: number
  name: string
  description: string
  type: "public" | "private"
  category: string
  memberCount: number
  createdBy: string
  createdAt: string
  isSystem: boolean
  members: any[]
}

export function MailComposer() {
  const [activeTab, setActiveTab] = useState("recipients")
  const [recipients, setRecipients] = useState<Recipient[]>([])
  const [selectedLists, setSelectedLists] = useState<MailingList[]>([])
  const [ccRecipients, setCcRecipients] = useState<Recipient[]>([])
  const [bccRecipients, setBccRecipients] = useState<Recipient[]>([])
  const [subject, setSubject] = useState("")
  const [content, setContent] = useState("")
  const [contentType, setContentType] = useState<"text" | "file" | "editor">("text")
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [attachments, setAttachments] = useState<Attachment[]>([])
  const [priority, setPriority] = useState("normale")
  const [scheduledDate, setScheduledDate] = useState("")
  const [requiresSignature, setRequiresSignature] = useState(false)
  const [isConfidential, setIsConfidential] = useState(false)
  const [deliveryMethod, setDeliveryMethod] = useState("email")

  const handleAddRecipient = (email: string, name: string, type: "individual" | "list" = "individual") => {
    const newRecipient: Recipient = {
      id: Date.now(),
      name: name || email,
      email,
      type,
    }
    setRecipients([...recipients, newRecipient])
  }

  const handleRemoveRecipient = (id: number) => {
    setRecipients(recipients.filter((r) => r.id !== id))
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setSelectedFile(file)
      setContentType("file")
    }
  }

  const handleAttachmentUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (files) {
      const newAttachments: Attachment[] = Array.from(files).map((file) => ({
        id: Date.now() + Math.random(),
        name: file.name,
        size: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
        type: file.type || "application/octet-stream",
      }))
      setAttachments([...attachments, ...newAttachments])
    }
  }

  const handleSend = () => {
    // Logique d'envoi
    console.log("Envoi du courrier:", {
      recipients,
      selectedLists,
      subject,
      content,
      contentType,
      attachments,
      priority,
      scheduledDate,
      requiresSignature,
      isConfidential,
      deliveryMethod,
    })
  }

  const handleSaveDraft = () => {
    // Logique de sauvegarde en brouillon
    console.log("Sauvegarde en brouillon")
  }

  return (
    <div className="space-y-6">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="recipients">Destinataires</TabsTrigger>
          <TabsTrigger value="content">Contenu</TabsTrigger>
          <TabsTrigger value="attachments">Pièces jointes</TabsTrigger>
          <TabsTrigger value="options">Options</TabsTrigger>
          <TabsTrigger value="preview">Aperçu</TabsTrigger>
        </TabsList>

        <TabsContent value="recipients" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="h-5 w-5" />
                <span>Sélection des destinataires</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Destinataires principaux */}
              <div>
                <Label className="text-base font-semibold">Destinataires principaux</Label>
                <div className="mt-3 space-y-3">
                  <div className="flex space-x-2">
                    <Input
                      placeholder="Nom du destinataire"
                      className="flex-1"
                      onKeyPress={(e) => {
                        if (e.key === "Enter") {
                          const target = e.target as HTMLInputElement
                          const emailInput = target.nextElementSibling as HTMLInputElement
                          if (emailInput?.value) {
                            handleAddRecipient(emailInput.value, target.value)
                            target.value = ""
                            emailInput.value = ""
                          }
                        }
                      }}
                    />
                    <Input
                      placeholder="email@exemple.com"
                      type="email"
                      className="flex-1"
                      onKeyPress={(e) => {
                        if (e.key === "Enter") {
                          const target = e.target as HTMLInputElement
                          const nameInput = target.previousElementSibling as HTMLInputElement
                          handleAddRecipient(target.value, nameInput?.value || "")
                          target.value = ""
                          if (nameInput) nameInput.value = ""
                        }
                      }}
                    />
                    <Button
                      variant="outline"
                      onClick={() => {
                        const nameInput = document.querySelector(
                          'input[placeholder="Nom du destinataire"]',
                        ) as HTMLInputElement
                        const emailInput = document.querySelector(
                          'input[placeholder="email@exemple.com"]',
                        ) as HTMLInputElement
                        if (emailInput?.value) {
                          handleAddRecipient(emailInput.value, nameInput?.value || "")
                          nameInput.value = ""
                          emailInput.value = ""
                        }
                      }}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>

                  {/* Liste des destinataires ajoutés */}
                  {recipients.length > 0 && (
                    <div className="space-y-2">
                      {recipients.map((recipient) => (
                        <div key={recipient.id} className="flex items-center space-x-3 p-3 bg-slate-50 rounded-lg">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback>
                              {recipient.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <p className="font-medium">{recipient.name}</p>
                            <p className="text-sm text-slate-600">{recipient.email}</p>
                          </div>
                          <Badge variant={recipient.type === "list" ? "default" : "secondary"}>
                            {recipient.type === "list" ? "Liste" : "Individuel"}
                          </Badge>
                          <Button variant="ghost" size="sm" onClick={() => handleRemoveRecipient(recipient.id)}>
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Sélection de listes de diffusion */}
              <div>
                <Label className="text-base font-semibold">Listes de diffusion</Label>
                <div className="mt-3">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="w-full bg-transparent">
                        <Users className="mr-2 h-4 w-4" />
                        Sélectionner des listes de diffusion
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>Sélectionner des listes de diffusion</DialogTitle>
                        <DialogDescription>Choisissez les listes de diffusion pour votre courrier</DialogDescription>
                      </DialogHeader>
                      <MailingListSelector selectedLists={selectedLists} onSelect={setSelectedLists} />
                    </DialogContent>
                  </Dialog>

                  {/* Listes sélectionnées */}
                  {selectedLists.length > 0 && (
                    <div className="mt-3 space-y-2">
                      {selectedLists.map((list) => (
                        <div key={list.id} className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                          <Users className="h-5 w-5 text-blue-600" />
                          <div className="flex-1">
                            <p className="font-medium">{list.name}</p>
                            <p className="text-sm text-slate-600">{list.memberCount} membres</p>
                          </div>
                          <Badge
                            variant="outline"
                            className={
                              list.type === "public" ? "bg-green-100 text-green-800" : "bg-blue-100 text-blue-800"
                            }
                          >
                            {list.type === "public" ? (
                              <Globe className="mr-1 h-3 w-3" />
                            ) : (
                              <Lock className="mr-1 h-3 w-3" />
                            )}
                            {list.type}
                          </Badge>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedLists(selectedLists.filter((l) => l.id !== list.id))}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* CC et BCC */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Copie (CC)</Label>
                  <Input className="mt-2" placeholder="Destinataires en copie..." />
                </div>
                <div>
                  <Label>Copie cachée (BCC)</Label>
                  <Input className="mt-2" placeholder="Destinataires en copie cachée..." />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="content" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FileText className="h-5 w-5" />
                <span>Contenu du courrier</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label>Objet</Label>
                <Input
                  className="mt-2"
                  placeholder="Objet du courrier..."
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>

              <div>
                <Label>Type de contenu</Label>
                <Select
                  value={contentType}
                  onValueChange={(value: "text" | "file" | "editor") => setContentType(value)}
                >
                  <SelectTrigger className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="text">Texte simple</SelectItem>
                    <SelectItem value="file">Fichier existant</SelectItem>
                    <SelectItem value="editor">Éditeur intégré</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {contentType === "text" && (
                <div>
                  <Label>Message</Label>
                  <Textarea
                    className="mt-2 min-h-[300px]"
                    placeholder="Rédigez votre message..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                  />
                </div>
              )}

              {contentType === "file" && (
                <div>
                  <Label>Fichier de contenu</Label>
                  <div className="mt-2 border-2 border-dashed border-slate-300 rounded-lg p-6 text-center">
                    <input
                      type="file"
                      onChange={handleFileUpload}
                      className="hidden"
                      id="content-file"
                      accept=".pdf,.doc,.docx,.txt"
                    />
                    <label htmlFor="content-file" className="cursor-pointer">
                      <Upload className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                      <p className="text-slate-600">Cliquez pour sélectionner un fichier ou glissez-déposez</p>
                      <p className="text-sm text-slate-500 mt-2">PDF, Word, ou fichier texte</p>
                    </label>
                    {selectedFile && (
                      <div className="mt-4 p-3 bg-slate-50 rounded-lg">
                        <p className="font-medium">{selectedFile.name}</p>
                        <p className="text-sm text-slate-600">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {contentType === "editor" && (
                <div>
                  <Label>Éditeur intégré</Label>
                  <div className="mt-2 border border-slate-300 rounded-lg">
                    <div className="border-b border-slate-300 p-3 bg-slate-50">
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Edit3 className="h-4 w-4" />
                        </Button>
                        <Select defaultValue="word">
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="word">Word</SelectItem>
                            <SelectItem value="excel">Excel</SelectItem>
                            <SelectItem value="powerpoint">PowerPoint</SelectItem>
                          </SelectContent>
                        </Select>
                        <Button variant="outline" size="sm">
                          <Save className="mr-2 h-4 w-4" />
                          Sauvegarder
                        </Button>
                      </div>
                    </div>
                    <div className="p-4 min-h-[300px] bg-white">
                      <Textarea
                        className="w-full h-full border-0 resize-none focus:ring-0"
                        placeholder="Utilisez l'éditeur intégré pour créer votre document..."
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="attachments" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Paperclip className="h-5 w-5" />
                <span>Pièces jointes</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center">
                <input type="file" onChange={handleAttachmentUpload} className="hidden" id="attachments" multiple />
                <label htmlFor="attachments" className="cursor-pointer">
                  <Paperclip className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                  <p className="text-slate-600">Cliquez pour ajouter des pièces jointes ou glissez-déposez</p>
                  <p className="text-sm text-slate-500 mt-2">Tous types de fichiers acceptés</p>
                </label>
              </div>

              {attachments.length > 0 && (
                <div className="space-y-3">
                  <h4 className="font-medium">Pièces jointes ({attachments.length})</h4>
                  {attachments.map((attachment) => (
                    <div
                      key={attachment.id}
                      className="flex items-center space-x-3 p-3 border border-slate-200 rounded-lg"
                    >
                      <FileText className="h-8 w-8 text-blue-600" />
                      <div className="flex-1">
                        <p className="font-medium">{attachment.name}</p>
                        <p className="text-sm text-slate-600">{attachment.size}</p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setAttachments(attachments.filter((a) => a.id !== attachment.id))}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="options" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Options d'envoi</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Priorité</Label>
                  <Select value={priority} onValueChange={setPriority}>
                    <SelectTrigger className="mt-2">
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
                  <Label>Mode de livraison</Label>
                  <Select value={deliveryMethod} onValueChange={setDeliveryMethod}>
                    <SelectTrigger className="mt-2">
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
              </div>

              <div>
                <Label>Programmation d'envoi</Label>
                <Input
                  type="datetime-local"
                  className="mt-2"
                  value={scheduledDate}
                  onChange={(e) => setScheduledDate(e.target.value)}
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox id="signature" checked={requiresSignature} onCheckedChange={setRequiresSignature} />
                  <Label htmlFor="signature">Signature électronique requise</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="confidential" checked={isConfidential} onCheckedChange={setIsConfidential} />
                  <Label htmlFor="confidential">Document confidentiel</Label>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="preview" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Eye className="h-5 w-5" />
                <span>Aperçu du courrier</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-slate-50 p-6 rounded-lg">
                <div className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium text-slate-600">Destinataires:</Label>
                    <div className="mt-1 flex flex-wrap gap-2">
                      {recipients.map((recipient) => (
                        <Badge key={recipient.id} variant="outline">
                          {recipient.name}
                        </Badge>
                      ))}
                      {selectedLists.map((list) => (
                        <Badge key={list.id} variant="default">
                          {list.name} ({list.memberCount})
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-slate-600">Objet:</Label>
                    <p className="mt-1 font-medium">{subject || "Aucun objet"}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-slate-600">Contenu:</Label>
                    <div className="mt-1 p-4 bg-white border rounded-lg">
                      {contentType === "text" && <p className="whitespace-pre-wrap">{content || "Aucun contenu"}</p>}
                      {contentType === "file" && selectedFile && (
                        <div className="flex items-center space-x-2">
                          <FileText className="h-5 w-5 text-blue-600" />
                          <span>{selectedFile.name}</span>
                        </div>
                      )}
                      {contentType === "editor" && (
                        <p className="whitespace-pre-wrap">{content || "Contenu de l'éditeur"}</p>
                      )}
                    </div>
                  </div>
                  {attachments.length > 0 && (
                    <div>
                      <Label className="text-sm font-medium text-slate-600">Pièces jointes:</Label>
                      <div className="mt-1 space-y-1">
                        {attachments.map((attachment) => (
                          <div key={attachment.id} className="flex items-center space-x-2">
                            <Paperclip className="h-4 w-4 text-slate-400" />
                            <span className="text-sm">{attachment.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Actions */}
      <div className="flex items-center justify-between pt-6 border-t border-slate-200">
        <div className="flex items-center space-x-2">
          {scheduledDate && (
            <Badge variant="outline" className="bg-blue-50 text-blue-700">
              <Calendar className="mr-1 h-3 w-3" />
              Programmé: {new Date(scheduledDate).toLocaleString()}
            </Badge>
          )}
          {isConfidential && (
            <Badge variant="outline" className="bg-red-50 text-red-700">
              <AlertCircle className="mr-1 h-3 w-3" />
              Confidentiel
            </Badge>
          )}
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" onClick={handleSaveDraft}>
            <Save className="mr-2 h-4 w-4" />
            Sauvegarder brouillon
          </Button>
          <Button onClick={handleSend} className="bg-gradient-to-r from-green-600 to-emerald-600">
            <Send className="mr-2 h-4 w-4" />
            {scheduledDate ? "Programmer l'envoi" : "Envoyer maintenant"}
          </Button>
        </div>
      </div>
    </div>
  )
}
