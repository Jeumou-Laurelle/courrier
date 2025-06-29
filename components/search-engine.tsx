"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import {
  Search,
  Filter,
  CalendarIcon,
  FileText,
  User,
  Tag,
  Clock,
  Download,
  Eye,
  Share2,
  Archive,
  MoreHorizontal,
  SortAsc,
  SortDesc,
  Grid,
  List,
  X,
  Zap,
} from "lucide-react"
import { format } from "date-fns"
import { fr } from "date-fns/locale"

export default function SearchEngine() {
  const [searchQuery, setSearchQuery] = useState("")
  const [viewMode, setViewMode] = useState<"list" | "grid">("list")
  const [sortBy, setSortBy] = useState("date")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")
  const [dateFrom, setDateFrom] = useState<Date>()
  const [dateTo, setDateTo] = useState<Date>()
  const [selectedFilters, setSelectedFilters] = useState<string[]>([])

  const searchResults = [
    {
      id: 1,
      title: "Demande de remboursement - Client ABC Corp",
      type: "Courrier entrant",
      category: "Réclamation",
      sender: "Marie Dubois",
      date: "2024-12-29",
      status: "En cours",
      priority: "Haute",
      size: "2.4 MB",
      hasAttachments: true,
      isConfidential: false,
      tags: ["Urgent", "Client VIP"],
      excerpt: "Suite à votre livraison du 15 décembre, nous constatons un défaut de conformité...",
    },
    {
      id: 2,
      title: "Facture n°2024-001234 - Prestation consulting",
      type: "Document",
      category: "Facture",
      sender: "Service Comptabilité",
      date: "2024-12-28",
      status: "Validé",
      priority: "Normale",
      size: "1.8 MB",
      hasAttachments: true,
      isConfidential: false,
      tags: ["Comptabilité"],
      excerpt: "Facture pour prestation de consulting réalisée en décembre 2024...",
    },
    {
      id: 3,
      title: "Contrat de partenariat - Révision clauses",
      type: "Courrier sortant",
      category: "Contrat",
      sender: "Cabinet Juridique",
      date: "2024-12-27",
      status: "Archivé",
      priority: "Haute",
      size: "3.2 MB",
      hasAttachments: true,
      isConfidential: true,
      tags: ["Confidentiel", "Juridique"],
      excerpt: "Révision des clauses contractuelles suite aux nouvelles réglementations...",
    },
  ]

  const filters = [
    { id: "type", label: "Type de document", options: ["Courrier entrant", "Courrier sortant", "Document interne"] },
    { id: "category", label: "Catégorie", options: ["Facture", "Contrat", "Réclamation", "RH", "Juridique"] },
    { id: "status", label: "Statut", options: ["En attente", "En cours", "Validé", "Rejeté", "Archivé"] },
    { id: "priority", label: "Priorité", options: ["Basse", "Normale", "Haute", "Urgente"] },
  ]

  const quickSearches = [
    { label: "Documents de cette semaine", query: "semaine", icon: Clock },
    { label: "Factures en attente", query: "facture attente", icon: FileText },
    { label: "Courriers urgents", query: "urgent", icon: Zap },
    { label: "Documents confidentiels", query: "confidentiel", icon: Eye },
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
      case "En attente":
        return "bg-amber-100 text-amber-800 border-amber-200"
      case "En cours":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "Validé":
        return "bg-emerald-100 text-emerald-800 border-emerald-200"
      case "Archivé":
        return "bg-gray-100 text-gray-800 border-gray-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const addFilter = (filterId: string, value: string) => {
    const filterKey = `${filterId}:${value}`
    if (!selectedFilters.includes(filterKey)) {
      setSelectedFilters([...selectedFilters, filterKey])
    }
  }

  const removeFilter = (filterKey: string) => {
    setSelectedFilters(selectedFilters.filter((f) => f !== filterKey))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Moteur de recherche</h1>
          <p className="text-slate-600">Recherchez et filtrez vos documents avec précision</p>
        </div>

        {/* Search Bar */}
        <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm mb-8">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5" />
                <Input
                  placeholder="Rechercher par titre, contenu, expéditeur, référence..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-12 text-lg bg-slate-50 border-slate-200 focus:bg-white"
                />
              </div>
              <Button className="h-12 px-8 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                <Search className="mr-2 h-5 w-5" />
                Rechercher
              </Button>
            </div>

            {/* Quick Searches */}
            <div className="mt-4">
              <p className="text-sm text-slate-600 mb-3">Recherches rapides :</p>
              <div className="flex flex-wrap gap-2">
                {quickSearches.map((quick, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    onClick={() => setSearchQuery(quick.query)}
                    className="text-slate-700 hover:bg-slate-100"
                  >
                    <quick.icon className="mr-2 h-4 w-4" />
                    {quick.label}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm sticky top-6">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Filter className="mr-2 h-5 w-5" />
                  Filtres
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Active Filters */}
                {selectedFilters.length > 0 && (
                  <div>
                    <Label className="text-sm font-medium mb-2 block">Filtres actifs</Label>
                    <div className="space-y-2">
                      {selectedFilters.map((filter) => (
                        <div key={filter} className="flex items-center justify-between bg-blue-50 p-2 rounded">
                          <span className="text-sm text-blue-800">{filter.split(":")[1]}</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeFilter(filter)}
                            className="h-6 w-6 p-0 text-blue-600 hover:text-blue-800"
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Date Range */}
                <div>
                  <Label className="text-sm font-medium mb-3 block">Période</Label>
                  <div className="space-y-2">
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="w-full justify-start text-left bg-transparent">
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {dateFrom ? format(dateFrom, "dd/MM/yyyy", { locale: fr }) : "Date de début"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar mode="single" selected={dateFrom} onSelect={setDateFrom} initialFocus />
                      </PopoverContent>
                    </Popover>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="w-full justify-start text-left bg-transparent">
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {dateTo ? format(dateTo, "dd/MM/yyyy", { locale: fr }) : "Date de fin"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar mode="single" selected={dateTo} onSelect={setDateTo} initialFocus />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>

                {/* Filter Categories */}
                {filters.map((filter) => (
                  <div key={filter.id}>
                    <Label className="text-sm font-medium mb-3 block">{filter.label}</Label>
                    <div className="space-y-2">
                      {filter.options.map((option) => (
                        <div key={option} className="flex items-center space-x-2">
                          <Checkbox
                            id={`${filter.id}-${option}`}
                            checked={selectedFilters.includes(`${filter.id}:${option}`)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                addFilter(filter.id, option)
                              } else {
                                removeFilter(`${filter.id}:${option}`)
                              }
                            }}
                          />
                          <Label htmlFor={`${filter.id}-${option}`} className="text-sm text-slate-700 cursor-pointer">
                            {option}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}

                <Button variant="outline" className="w-full bg-transparent" onClick={() => setSelectedFilters([])}>
                  Effacer tous les filtres
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Results */}
          <div className="lg:col-span-3">
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Résultats de recherche</CardTitle>
                    <CardDescription>{searchResults.length} documents trouvés</CardDescription>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="w-40">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="date">Date</SelectItem>
                        <SelectItem value="title">Titre</SelectItem>
                        <SelectItem value="sender">Expéditeur</SelectItem>
                        <SelectItem value="priority">Priorité</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
                    >
                      {sortOrder === "asc" ? <SortAsc className="h-4 w-4" /> : <SortDesc className="h-4 w-4" />}
                    </Button>
                    <div className="flex border rounded-lg">
                      <Button
                        variant={viewMode === "list" ? "default" : "ghost"}
                        size="sm"
                        onClick={() => setViewMode("list")}
                        className="rounded-r-none"
                      >
                        <List className="h-4 w-4" />
                      </Button>
                      <Button
                        variant={viewMode === "grid" ? "default" : "ghost"}
                        size="sm"
                        onClick={() => setViewMode("grid")}
                        className="rounded-l-none"
                      >
                        <Grid className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                {viewMode === "list" ? (
                  <div className="space-y-0">
                    {searchResults.map((result, index) => (
                      <div
                        key={result.id}
                        className={`p-6 hover:bg-slate-50 transition-colors cursor-pointer ${
                          index !== searchResults.length - 1 ? "border-b border-slate-100" : ""
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center space-x-3 mb-3">
                              <h3 className="font-semibold text-slate-900 truncate">{result.title}</h3>
                              <div className="flex items-center space-x-2">
                                <Badge variant="outline" className={getPriorityColor(result.priority)}>
                                  {result.priority}
                                </Badge>
                                <Badge variant="outline" className={getStatusColor(result.status)}>
                                  {result.status}
                                </Badge>
                                {result.isConfidential && (
                                  <Badge variant="outline" className="bg-purple-100 text-purple-800 border-purple-200">
                                    Confidentiel
                                  </Badge>
                                )}
                              </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-slate-600 mb-3">
                              <div className="flex items-center space-x-2">
                                <FileText className="h-4 w-4" />
                                <span>{result.type}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <User className="h-4 w-4" />
                                <span>{result.sender}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <CalendarIcon className="h-4 w-4" />
                                <span>{result.date}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Archive className="h-4 w-4" />
                                <span>{result.size}</span>
                              </div>
                            </div>

                            <p className="text-sm text-slate-700 mb-3">{result.excerpt}</p>

                            <div className="flex items-center space-x-2">
                              {result.tags.map((tag) => (
                                <Badge key={tag} variant="secondary" className="text-xs">
                                  <Tag className="mr-1 h-3 w-3" />
                                  {tag}
                                </Badge>
                              ))}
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
                              <Share2 className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
                    {searchResults.map((result) => (
                      <Card key={result.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                        <CardHeader className="pb-3">
                          <div className="flex items-start justify-between">
                            <CardTitle className="text-base truncate">{result.title}</CardTitle>
                            <div className="flex items-center space-x-1">
                              <Badge variant="outline" className={getPriorityColor(result.priority)} size="sm">
                                {result.priority}
                              </Badge>
                            </div>
                          </div>
                          <CardDescription className="text-sm">
                            {result.type} • {result.sender}
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="pt-0">
                          <p className="text-sm text-slate-700 mb-3 line-clamp-2">{result.excerpt}</p>
                          <div className="flex items-center justify-between text-xs text-slate-500">
                            <span>{result.date}</span>
                            <span>{result.size}</span>
                          </div>
                          <div className="flex items-center justify-between mt-3">
                            <div className="flex space-x-1">
                              {result.tags.slice(0, 2).map((tag) => (
                                <Badge key={tag} variant="secondary" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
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
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
