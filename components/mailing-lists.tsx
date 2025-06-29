"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Users, Plus, Search, Globe, Lock, Mail, Download, Upload } from "lucide-react"

export interface Contact {
  id: string
  name: string
  email: string
  department: string
  role: string
  company?: string
  isExternal: boolean
}

export interface MailingList {
  id: string
  name: string
  description: string
  contacts: Contact[]
  isPublic: boolean
  createdBy: string
  createdAt: string
  category: string
}

interface MailingListSelectorProps {
  selectedLists: MailingList[]
  onSelect: (lists: MailingList[]) => void
}

export function MailingListSelector({ selectedLists, onSelect }: MailingListSelectorProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [filterCategory, setFilterCategory] = useState("all")

  // Données de démonstration
  const availableLists: MailingList[] = [
    {
      id: "1",
      name: "Direction Générale",
      description: "Membres de la direction générale et cadres supérieurs",
      contacts: [
        {
          id: "1",
          name: "Marie Dubois",
          email: "marie.dubois@luvvix.com",
          department: "Direction",
          role: "Directrice Générale",
          isExternal: false,
        },
        {
          id: "2",
          name: "Pierre Martin",
          email: "pierre.martin@luvvix.com",
          department: "Direction",
          role: "Directeur Adjoint",
          isExternal: false,
        },
      ],
      isPublic: true,
      createdBy: "admin",
      createdAt: "2024-01-15",
      category: "Direction",
    },
    {
      id: "2",
      name: "Service Comptabilité",
      description: "Équipe comptabilité et gestion financière",
      contacts: [
        {
          id: "3",
          name: "Sophie Laurent",
          email: "sophie.laurent@luvvix.com",
          department: "Comptabilité",
          role: "Responsable Comptable",
          isExternal: false,
        },
        {
          id: "4",
          name: "Jean Dupont",
          email: "jean.dupont@luvvix.com",
          department: "Comptabilité",
          role: "Comptable",
          isExternal: false,
        },
      ],
      isPublic: true,
      createdBy: "manager",
      createdAt: "2024-02-01",
      category: "Comptabilité",
    },
    {
      id: "3",
      name: "Partenaires Externes",
      description: "Contacts externes et partenaires commerciaux",
      contacts: [
        {
          id: "5",
          name: "Cabinet Juridique Durand",
          email: "contact@cabinet-durand.fr",
          department: "Externe",
          role: "Conseil Juridique",
          company: "Cabinet Durand & Associés",
          isExternal: true,
        },
        {
          id: "6",
          name: "Expert-Comptable Martin",
          email: "martin@expertise-comptable.fr",
          department: "Externe",
          role: "Expert-Comptable",
          company: "Cabinet Martin",
          isExternal: true,
        },
      ],
      isPublic: false,
      createdBy: "admin",
      createdAt: "2024-01-20",
      category: "Externe",
    },
    {
      id: "4",
      name: "Équipe RH",
      description: "Service des ressources humaines",
      contacts: [
        {
          id: "7",
          name: "Claire Moreau",
          email: "claire.moreau@luvvix.com",
          department: "RH",
          role: "Responsable RH",
          isExternal: false,
        },
      ],
      isPublic: true,
      createdBy: "manager",
      createdAt: "2024-02-10",
      category: "RH",
    },
  ]

  const filteredLists = availableLists.filter((list) => {
    const matchesSearch =
      list.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      list.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = filterCategory === "all" || list.category === filterCategory
    return matchesSearch && matchesCategory
  })

  const toggleListSelection = (list: MailingList) => {
    const isSelected = selectedLists.find((l) => l.id === list.id)
    if (isSelected) {
      onSelect(selectedLists.filter((l) => l.id !== list.id))
    } else {
      onSelect([...selectedLists, list])
    }
  }

  return (
    <div className="space-y-6">
      {/* Filtres et recherche */}
      <div className="flex items-center space-x-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Rechercher une liste..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={filterCategory} onValueChange={setFilterCategory}>
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Toutes les catégories</SelectItem>
            <SelectItem value="Direction">Direction</SelectItem>
            <SelectItem value="Comptabilité">Comptabilité</SelectItem>
            <SelectItem value="RH">Ressources Humaines</SelectItem>
            <SelectItem value="Externe">Externe</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Liste des listes de diffusion */}
      <div className="max-h-96 overflow-y-auto space-y-3">
        {filteredLists.map((list) => {
          const isSelected = selectedLists.find((l) => l.id === list.id)
          return (
            <div
              key={list.id}
              className={`p-4 border rounded-lg cursor-pointer transition-all ${
                isSelected ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
              }`}
              onClick={() => toggleListSelection(list)}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3 flex-1">
                  <Checkbox checked={!!isSelected} onChange={() => {}} className="mt-1" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="font-semibold text-gray-900">{list.name}</h3>
                      <Badge variant="outline" className="text-xs">
                        {list.category}
                      </Badge>
                      {list.isPublic ? (
                        <Badge className="bg-green-100 text-green-800 text-xs">
                          <Globe className="mr-1 h-2 w-2" />
                          Publique
                        </Badge>
                      ) : (
                        <Badge className="bg-orange-100 text-orange-800 text-xs">
                          <Lock className="mr-1 h-2 w-2" />
                          Privée
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{list.description}</p>
                    <div className="flex items-center space-x-4 text-xs text-gray-500">
                      <span>{list.contacts.length} contact(s)</span>
                      <span>Créée le {list.createdAt}</span>
                      <span>Par {list.createdBy}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Aperçu des contacts */}
              <div className="mt-3 flex items-center space-x-2">
                <span className="text-xs text-gray-500">Contacts:</span>
                <div className="flex -space-x-1">
                  {list.contacts.slice(0, 3).map((contact) => (
                    <Avatar key={contact.id} className="h-6 w-6 border-2 border-white">
                      <AvatarFallback className="text-xs">
                        {contact.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                  ))}
                  {list.contacts.length > 3 && (
                    <div className="h-6 w-6 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center">
                      <span className="text-xs text-gray-600">+{list.contacts.length - 3}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {filteredLists.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <Users className="h-12 w-12 mx-auto mb-2 text-gray-300" />
          <p>Aucune liste de diffusion trouvée</p>
        </div>
      )}
    </div>
  )
}

export function MailingListManager() {
  const [selectedTab, setSelectedTab] = useState("lists")
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Listes de diffusion</h2>
          <p className="text-gray-600">Gérez vos listes de diffusion et contacts</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline">
            <Upload className="mr-2 h-4 w-4" />
            Importer
          </Button>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Exporter
          </Button>
          <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Nouvelle liste
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Créer une nouvelle liste de diffusion</DialogTitle>
                <DialogDescription>Configurez votre nouvelle liste de diffusion</DialogDescription>
              </DialogHeader>
              <CreateMailingListForm onClose={() => setShowCreateDialog(false)} />
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList>
          <TabsTrigger value="lists">Listes de diffusion</TabsTrigger>
          <TabsTrigger value="contacts">Contacts</TabsTrigger>
          <TabsTrigger value="groups">Groupes de travail</TabsTrigger>
        </TabsList>

        <TabsContent value="lists" className="space-y-6">
          <MailingListSelector selectedLists={[]} onSelect={() => {}} />
        </TabsContent>

        <TabsContent value="contacts">
          <Card>
            <CardHeader>
              <CardTitle>Gestion des contacts</CardTitle>
              <CardDescription>Gérez votre carnet d'adresses et contacts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-gray-500">
                <Mail className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                <p>Module de gestion des contacts à implémenter</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="groups">
          <Card>
            <CardHeader>
              <CardTitle>Groupes de travail</CardTitle>
              <CardDescription>Organisez vos équipes en groupes de travail</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-gray-500">
                <Users className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                <p>Module de gestion des groupes de travail à implémenter</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function CreateMailingListForm({ onClose }: { onClose: () => void }) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    isPublic: true,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Logique de création de la liste
    console.log("Création de la liste:", formData)
    onClose()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="name">Nom de la liste *</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Ex: Équipe Marketing"
            required
          />
        </div>
        <div>
          <Label htmlFor="category">Catégorie</Label>
          <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
            <SelectTrigger>
              <SelectValue placeholder="Sélectionner une catégorie" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="direction">Direction</SelectItem>
              <SelectItem value="comptabilite">Comptabilité</SelectItem>
              <SelectItem value="rh">Ressources Humaines</SelectItem>
              <SelectItem value="commercial">Commercial</SelectItem>
              <SelectItem value="technique">Technique</SelectItem>
              <SelectItem value="externe">Externe</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="Description de la liste de diffusion..."
          rows={3}
        />
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox
          id="isPublic"
          checked={formData.isPublic}
          onCheckedChange={(checked) => setFormData({ ...formData, isPublic: checked as boolean })}
        />
        <Label htmlFor="isPublic">Liste publique (visible par tous les utilisateurs)</Label>
      </div>

      <div className="flex justify-end space-x-3">
        <Button type="button" variant="outline" onClick={onClose}>
          Annuler
        </Button>
        <Button type="submit">Créer la liste</Button>
      </div>
    </form>
  )
}
