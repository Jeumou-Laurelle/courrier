"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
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
import { Plus, Users, Edit, Trash2, Eye, UserPlus, Search, Filter, Globe, Lock, Building, Tag } from "lucide-react"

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
  members: Contact[]
}

interface Contact {
  id: number
  name: string
  email: string
  company?: string
  department?: string
  role?: string
  type: "internal" | "external"
}

const getTypeColor = (type: string) => {
  switch (type) {
    case "public":
      return "bg-green-100 text-green-800 border-green-200"
    case "private":
      return "bg-blue-100 text-blue-800 border-blue-200"
    default:
      return "bg-gray-100 text-gray-800 border-gray-200"
  }
}

const getContactTypeColor = (type: string) => {
  switch (type) {
    case "internal":
      return "bg-blue-100 text-blue-800"
    case "external":
      return "bg-orange-100 text-orange-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

export function MailingListManager() {
  const [selectedList, setSelectedList] = useState<number | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterType, setFilterType] = useState("all")

  const mailingLists: MailingList[] = [
    {
      id: 1,
      name: "Direction Générale",
      description: "Membres de la direction générale",
      type: "public",
      category: "Direction",
      memberCount: 5,
      createdBy: "Système",
      createdAt: "2024-01-15",
      isSystem: true,
      members: [
        {
          id: 1,
          name: "Pierre Durand",
          email: "pierre.durand@luvvix.com",
          company: "LuvviX",
          department: "Direction",
          role: "Directeur Général",
          type: "internal",
        },
        {
          id: 2,
          name: "Marie Dubois",
          email: "marie.dubois@luvvix.com",
          company: "LuvviX",
          department: "Direction",
          role: "Directrice Adjointe",
          type: "internal",
        },
      ],
    },
    {
      id: 2,
      name: "Clients VIP",
      description: "Clients prioritaires nécessitant un suivi particulier",
      type: "private",
      category: "Commercial",
      memberCount: 12,
      createdBy: "Sophie Leroy",
      createdAt: "2024-02-20",
      isSystem: false,
      members: [
        {
          id: 3,
          name: "Jean Dupont",
          email: "jean.dupont@abc-corp.com",
          company: "ABC Corporation",
          role: "Directeur Achats",
          type: "external",
        },
        {
          id: 4,
          name: "Claire Martin",
          email: "claire.martin@xyz-group.fr",
          company: "XYZ Group",
          role: "Responsable Projet",
          type: "external",
        },
      ],
    },
    {
      id: 3,
      name: "Équipe Comptabilité",
      description: "Service comptabilité et finance",
      type: "public",
      category: "Finance",
      memberCount: 8,
      createdBy: "Jean Martin",
      createdAt: "2024-03-10",
      isSystem: false,
      members: [
        {
          id: 5,
          name: "Anne Petit",
          email: "anne.petit@luvvix.com",
          company: "LuvviX",
          department: "Comptabilité",
          role: "Comptable",
          type: "internal",
        },
      ],
    },
  ]

  const contacts: Contact[] = [
    {
      id: 6,
      name: "Marc Rousseau",
      email: "marc.rousseau@luvvix.com",
      company: "LuvviX",
      department: "IT",
      role: "Développeur",
      type: "internal",
    },
    {
      id: 7,
      name: "Julie Moreau",
      email: "julie.moreau@partenaire.com",
      company: "Partenaire SA",
      role: "Chef de Projet",
      type: "external",
    },
  ]

  const filteredLists = mailingLists.filter((list) => {
    const matchesSearch =
      list.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      list.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = filterType === "all" || list.type === filterType
    return matchesSearch && matchesType
  })

  return (
    <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-blue-600" />
              <span>Listes de diffusion</span>
            </CardTitle>
            <CardDescription>Gestion des groupes de destinataires pour les courriers</CardDescription>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Nouvelle liste
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl">
              <DialogHeader>
                <DialogTitle>Créer une nouvelle liste de diffusion</DialogTitle>
                <DialogDescription>
                  Configurez une liste de destinataires pour faciliter l'envoi de courriers
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-6 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Nom de la liste</Label>
                    <Input placeholder="Ex: Équipe Marketing" />
                  </div>
                  <div>
                    <Label>Catégorie</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="direction">Direction</SelectItem>
                        <SelectItem value="commercial">Commercial</SelectItem>
                        <SelectItem value="finance">Finance</SelectItem>
                        <SelectItem value="rh">Ressources Humaines</SelectItem>
                        <SelectItem value="it">Informatique</SelectItem>
                        <SelectItem value="juridique">Juridique</SelectItem>
                        <SelectItem value="externe">Externe</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label>Description</Label>
                  <Textarea placeholder="Description de la liste et de son usage..." />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Type de liste</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="public">
                          <div className="flex items-center space-x-2">
                            <Globe className="h-4 w-4" />
                            <span>Publique - Visible par tous</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="private">
                          <div className="flex items-center space-x-2">
                            <Lock className="h-4 w-4" />
                            <span>Privée - Visible par le créateur</span>
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center space-x-2 pt-6">
                    <Checkbox id="system-list" />
                    <Label htmlFor="system-list">Liste système (gérée par admin)</Label>
                  </div>
                </div>
                <div>
                  <Label>Membres de la liste</Label>
                  <div className="mt-2 space-y-2">
                    <div className="flex space-x-2">
                      <Input placeholder="Nom" className="flex-1" />
                      <Input placeholder="email@exemple.com" className="flex-1" />
                      <Select>
                        <SelectTrigger className="w-32">
                          <SelectValue placeholder="Type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="internal">Interne</SelectItem>
                          <SelectItem value="external">Externe</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button variant="outline" size="sm">
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline">Annuler</Button>
                  <Button>Créer la liste</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        {/* Filtres et recherche */}
        <div className="flex items-center space-x-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Rechercher une liste..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous les types</SelectItem>
              <SelectItem value="public">Publiques</SelectItem>
              <SelectItem value="private">Privées</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            Plus de filtres
          </Button>
        </div>

        {/* Liste des listes de diffusion */}
        <div className="space-y-4">
          {filteredLists.map((list) => (
            <Card key={list.id} className="border border-slate-200 hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="font-semibold text-slate-900">{list.name}</h3>
                      <Badge variant="outline" className={getTypeColor(list.type)}>
                        {list.type === "public" ? (
                          <>
                            <Globe className="mr-1 h-3 w-3" />
                            Publique
                          </>
                        ) : (
                          <>
                            <Lock className="mr-1 h-3 w-3" />
                            Privée
                          </>
                        )}
                      </Badge>
                      {list.isSystem && (
                        <Badge className="bg-purple-100 text-purple-800">
                          <Tag className="mr-1 h-3 w-3" />
                          Système
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-slate-600 mb-3">{list.description}</p>
                    <div className="flex items-center space-x-4 text-sm text-slate-500">
                      <div className="flex items-center space-x-1">
                        <Users className="h-4 w-4" />
                        <span>{list.memberCount} membres</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Building className="h-4 w-4" />
                        <span>{list.category}</span>
                      </div>
                      <div>Créée par {list.createdBy}</div>
                      <div>{list.createdAt}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <UserPlus className="h-4 w-4" />
                    </Button>
                    {!list.isSystem && (
                      <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>

                {/* Aperçu des membres */}
                <div className="border-t border-slate-200 pt-4">
                  <h4 className="text-sm font-medium text-slate-900 mb-3">Membres ({list.members.length})</h4>
                  <div className="flex flex-wrap gap-2">
                    {list.members.slice(0, 3).map((member) => (
                      <div key={member.id} className="flex items-center space-x-2 bg-slate-50 rounded-lg p-2">
                        <Avatar className="h-6 w-6">
                          <AvatarFallback className="text-xs">
                            {member.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-slate-900 truncate">{member.name}</p>
                          <p className="text-xs text-slate-500 truncate">{member.email}</p>
                        </div>
                        <Badge className={getContactTypeColor(member.type)} variant="secondary">
                          {member.type === "internal" ? "Int." : "Ext."}
                        </Badge>
                      </div>
                    ))}
                    {list.members.length > 3 && (
                      <div className="flex items-center justify-center bg-slate-100 rounded-lg p-2 min-w-[60px]">
                        <span className="text-sm text-slate-600">+{list.members.length - 3}</span>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredLists.length === 0 && (
          <div className="text-center py-12">
            <Users className="h-12 w-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Aucune liste trouvée</h3>
            <p className="text-slate-600">
              {searchQuery || filterType !== "all"
                ? "Aucune liste ne correspond à vos critères de recherche."
                : "Créez votre première liste de diffusion pour organiser vos destinataires."}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export function MailingListSelector({
  onSelect,
  selectedLists = [],
}: {
  onSelect: (lists: MailingList[]) => void
  selectedLists?: MailingList[]
}) {
  const [searchQuery, setSearchQuery] = useState("")

  const mailingLists: MailingList[] = [
    {
      id: 1,
      name: "Direction Générale",
      description: "Membres de la direction générale",
      type: "public",
      category: "Direction",
      memberCount: 5,
      createdBy: "Système",
      createdAt: "2024-01-15",
      isSystem: true,
      members: [],
    },
    {
      id: 2,
      name: "Clients VIP",
      description: "Clients prioritaires",
      type: "private",
      category: "Commercial",
      memberCount: 12,
      createdBy: "Sophie Leroy",
      createdAt: "2024-02-20",
      isSystem: false,
      members: [],
    },
  ]

  const filteredLists = mailingLists.filter((list) => list.name.toLowerCase().includes(searchQuery.toLowerCase()))

  const handleListToggle = (list: MailingList) => {
    const isSelected = selectedLists.some((selected) => selected.id === list.id)
    if (isSelected) {
      onSelect(selectedLists.filter((selected) => selected.id !== list.id))
    } else {
      onSelect([...selectedLists, list])
    }
  }

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
        <Input
          placeholder="Rechercher une liste..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      <div className="max-h-60 overflow-y-auto space-y-2">
        {filteredLists.map((list) => (
          <div
            key={list.id}
            className="flex items-center space-x-3 p-3 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
            onClick={() => handleListToggle(list)}
          >
            <Checkbox
              checked={selectedLists.some((selected) => selected.id === list.id)}
              onChange={() => handleListToggle(list)}
            />
            <div className="flex-1">
              <div className="flex items-center space-x-2">
                <span className="font-medium">{list.name}</span>
                <Badge variant="outline" className={getTypeColor(list.type)}>
                  {list.type === "public" ? <Globe className="mr-1 h-3 w-3" /> : <Lock className="mr-1 h-3 w-3" />}
                  {list.type}
                </Badge>
              </div>
              <p className="text-sm text-slate-600">{list.memberCount} membres</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
