"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Users, Plus, Edit, Trash2, Mail, Search, Building, Tag, Globe, Lock } from "lucide-react"

interface Contact {
  id: string
  name: string
  email: string
  department: string
  role: string
  company?: string
  isExternal: boolean
}

interface MailingList {
  id: string
  name: string
  description: string
  contacts: Contact[]
  isPublic: boolean
  createdBy: string
  createdAt: string
  category: string
}

export function MailingListManager() {
  const [mailingLists, setMailingLists] = useState<MailingList[]>([
    {
      id: "1",
      name: "Direction Générale",
      description: "Membres de la direction générale",
      contacts: [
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
      ],
      isPublic: true,
      createdBy: "admin",
      createdAt: "2024-12-01",
      category: "Direction",
    },
    {
      id: "2",
      name: "Équipe Comptabilité",
      description: "Service comptabilité et finance",
      contacts: [
        {
          id: "3",
          name: "Jean Martin",
          email: "jean.martin@luvvix.com",
          department: "Comptabilité",
          role: "Comptable",
          isExternal: false,
        },
        {
          id: "4",
          name: "Sophie Leroy",
          email: "sophie.leroy@luvvix.com",
          department: "Comptabilité",
          role: "Responsable Comptable",
          isExternal: false,
        },
      ],
      isPublic: true,
      createdBy: "admin",
      createdAt: "2024-12-01",
      category: "Département",
    },
    {
      id: "3",
      name: "Partenaires Externes",
      description: "Contacts externes et partenaires",
      contacts: [
        {
          id: "5",
          name: "Cabinet Juridique Durand",
          email: "contact@cabinet-durand.fr",
          department: "Externe",
          role: "Partenaire",
          company: "Cabinet Durand & Associés",
          isExternal: true,
        },
      ],
      isPublic: false,
      createdBy: "manager",
      createdAt: "2024-12-15",
      category: "Externe",
    },
  ])

  const [selectedContacts, setSelectedContacts] = useState<Contact[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [newListName, setNewListName] = useState("")
  const [newListDescription, setNewListDescription] = useState("")
  const [isCreatingList, setIsCreatingList] = useState(false)

  const allContacts: Contact[] = [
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
      name: "Jean Martin",
      email: "jean.martin@luvvix.com",
      department: "Comptabilité",
      role: "Comptable",
      isExternal: false,
    },
    {
      id: "4",
      name: "Sophie Leroy",
      email: "sophie.leroy@luvvix.com",
      department: "Comptabilité",
      role: "Responsable Comptable",
      isExternal: false,
    },
    {
      id: "5",
      name: "Cabinet Juridique Durand",
      email: "contact@cabinet-durand.fr",
      department: "Externe",
      role: "Partenaire",
      company: "Cabinet Durand & Associés",
      isExternal: true,
    },
    {
      id: "6",
      name: "ABC Corporation",
      email: "contact@abc-corp.com",
      department: "Externe",
      role: "Client",
      company: "ABC Corporation",
      isExternal: true,
    },
  ]

  const handleCreateList = () => {
    if (newListName && selectedContacts.length > 0) {
      const newList: MailingList = {
        id: Date.now().toString(),
        name: newListName,
        description: newListDescription,
        contacts: selectedContacts,
        isPublic: false,
        createdBy: "current_user",
        createdAt: new Date().toISOString().split("T")[0],
        category: "Personnalisée",
      }
      setMailingLists([...mailingLists, newList])
      setNewListName("")
      setNewListDescription("")
      setSelectedContacts([])
      setIsCreatingList(false)
    }
  }

  const toggleContactSelection = (contact: Contact) => {
    setSelectedContacts((prev) =>
      prev.find((c) => c.id === contact.id) ? prev.filter((c) => c.id !== contact.id) : [...prev, contact],
    )
  }

  const filteredContacts = allContacts.filter(
    (contact) =>
      contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contact.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contact.department.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Listes de diffusion</h2>
          <p className="text-slate-600">Gérez vos listes de contacts pour l'envoi de courriers</p>
        </div>
        <Dialog open={isCreatingList} onOpenChange={setIsCreatingList}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              <Plus className="mr-2 h-4 w-4" />
              Nouvelle liste
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle>Créer une nouvelle liste de diffusion</DialogTitle>
              <DialogDescription>Sélectionnez les contacts à inclure dans votre liste de diffusion</DialogDescription>
            </DialogHeader>
            <div className="space-y-6 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Nom de la liste</Label>
                  <Input
                    value={newListName}
                    onChange={(e) => setNewListName(e.target.value)}
                    placeholder="Ex: Équipe Marketing"
                  />
                </div>
                <div>
                  <Label>Description</Label>
                  <Input
                    value={newListDescription}
                    onChange={(e) => setNewListDescription(e.target.value)}
                    placeholder="Description de la liste"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {/* Sélection des contacts */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold">Contacts disponibles</h3>
                    <div className="relative">
                      <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <Input
                        placeholder="Rechercher..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-8 w-48"
                      />
                    </div>
                  </div>
                  <div className="border rounded-lg max-h-96 overflow-y-auto">
                    {filteredContacts.map((contact) => (
                      <div
                        key={contact.id}
                        className="flex items-center space-x-3 p-3 hover:bg-slate-50 border-b last:border-b-0"
                      >
                        <Checkbox
                          checked={selectedContacts.some((c) => c.id === contact.id)}
                          onCheckedChange={() => toggleContactSelection(contact)}
                        />
                        <div className="flex-1">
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
                    ))}
                  </div>
                </div>

                {/* Contacts sélectionnés */}
                <div>
                  <h3 className="font-semibold mb-4">Contacts sélectionnés ({selectedContacts.length})</h3>
                  <div className="border rounded-lg max-h-96 overflow-y-auto">
                    {selectedContacts.length === 0 ? (
                      <div className="p-8 text-center text-slate-500">
                        <Users className="h-12 w-12 mx-auto mb-2 text-slate-300" />
                        <p>Aucun contact sélectionné</p>
                      </div>
                    ) : (
                      selectedContacts.map((contact) => (
                        <div
                          key={contact.id}
                          className="flex items-center justify-between p-3 border-b last:border-b-0"
                        >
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
                          </div>
                          <Button variant="ghost" size="sm" onClick={() => toggleContactSelection(contact)}>
                            <Trash2 className="h-4 w-4 text-red-500" />
                          </Button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setIsCreatingList(false)}>
                  Annuler
                </Button>
                <Button onClick={handleCreateList} disabled={!newListName || selectedContacts.length === 0}>
                  Créer la liste
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Listes existantes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mailingLists.map((list) => (
          <Card key={list.id} className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <Users className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{list.name}</CardTitle>
                    <div className="flex items-center space-x-2 mt-1">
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
                        <Badge className="bg-orange-100 text-orange-800 text-xs">
                          <Lock className="mr-1 h-2 w-2" />
                          Privée
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  <Edit className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription className="mb-4">{list.description}</CardDescription>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Contacts:</span>
                  <span className="font-medium">{list.contacts.length}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Créée le:</span>
                  <span className="font-medium">{list.createdAt}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Par:</span>
                  <span className="font-medium">{list.createdBy}</span>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                <h4 className="text-sm font-medium text-slate-700">Aperçu des contacts:</h4>
                <div className="space-y-1">
                  {list.contacts.slice(0, 3).map((contact) => (
                    <div key={contact.id} className="flex items-center space-x-2 text-sm">
                      <Mail className="h-3 w-3 text-slate-400" />
                      <span className="text-slate-600 truncate">{contact.name}</span>
                      {contact.isExternal && (
                        <Badge variant="outline" className="text-xs">
                          <Building className="mr-1 h-2 w-2" />
                          Ext
                        </Badge>
                      )}
                    </div>
                  ))}
                  {list.contacts.length > 3 && (
                    <p className="text-xs text-slate-500 pl-5">+{list.contacts.length - 3} autres contacts</p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

export type { MailingList, Contact }
