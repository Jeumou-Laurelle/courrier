"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Archive,
  Search,
  Filter,
  Download,
  Eye,
  CalendarIcon,
  Shield,
  Database,
  HardDrive,
  Trash2,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  FolderOpen,
  Lock,
} from "lucide-react"
import { format } from "date-fns"
import { fr } from "date-fns/locale"

export default function Archives() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filterCategory, setFilterCategory] = useState("all")
  const [filterYear, setFilterYear] = useState("all")
  const [dateFrom, setDateFrom] = useState<Date>()
  const [dateTo, setDateTo] = useState<Date>()
  const [selectedTab, setSelectedTab] = useState("documents")

  const archivedDocuments = [
    {
      id: 1,
      reference: "ARC-2023-001234",
      title: "Contrat de partenariat - Société ABC",
      category: "Contrat",
      originalDate: "2023-03-15",
      archivedDate: "2024-03-15",
      retentionPeriod: "10 ans",
      expiryDate: "2034-03-15",
      size: "2.4 MB",
      format: "PDF",
      location: "Serveur Principal / Archives / Contrats / 2023",
      isEncrypted: true,
      accessLevel: "Confidentiel",
      lastAccessed: "2024-11-15",
      checksum: "SHA256:a1b2c3d4...",
      status: "Archivé",
      tags: ["Contrat", "Partenariat", "Juridique"],
    },
    {
      id: 2,
      reference: "ARC-2022-005678",
      title: "Factures Q4 2022 - Lot consolidé",
      category: "Facture",
      originalDate: "2022-12-31",
      archivedDate: "2023-12-31",
      retentionPeriod: "7 ans",
      expiryDate: "2030-12-31",
      size: "15.8 MB",
      format: "ZIP",
      location: "Serveur Secondaire / Archives / Comptabilité / 2022",
      isEncrypted: true,
      accessLevel: "Interne",
      lastAccessed: "2024-10-22",
      checksum: "SHA256:e5f6g7h8...",
      status: "Archivé",
      tags: ["Facture", "Comptabilité", "Q4"],
    },
    {
      id: 3,
      reference: "ARC-2021-009876",
      title: "Correspondance client - Réclamations 2021",
      category: "Correspondance",
      originalDate: "2021-12-31",
      archivedDate: "2022-12-31",
      retentionPeriod: "5 ans",
      expiryDate: "2027-12-31",
      size: "8.2 MB",
      format: "PDF",
      location: "Serveur Principal / Archives / Correspondance / 2021",
      isEncrypted: false,
      accessLevel: "Public",
      lastAccessed: "2024-09-10",
      checksum: "SHA256:i9j0k1l2...",
      status: "Expire bientôt",
      tags: ["Correspondance", "Réclamation", "Client"],
    },
  ]

  const archiveStats = {
    totalDocuments: 12847,
    totalSize: "2.4 TB",
    documentsThisYear: 1256,
    expiringDocuments: 23,
    encryptedDocuments: 8934,
    storageUsed: 78,
  }

  const retentionRules = [
    {
      id: 1,
      name: "Contrats commerciaux",
      category: "Contrat",
      period: "10 ans",
      autoDelete: false,
      description: "Conservation légale des contrats commerciaux",
    },
    {
      id: 2,
      name: "Documents comptables",
      category: "Facture",
      period: "7 ans",
      autoDelete: true,
      description: "Obligations fiscales et comptables",
    },
    {
      id: 3,
      name: "Correspondance générale",
      category: "Correspondance",
      period: "5 ans",
      autoDelete: true,
      description: "Conservation standard de la correspondance",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Archivé":
        return "bg-green-100 text-green-800 border-green-200"
      case "Expire bientôt":
        return "bg-amber-100 text-amber-800 border-amber-200"
      case "Expiré":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getAccessLevelColor = (level: string) => {
    switch (level) {
      case "Confidentiel":
        return "bg-red-100 text-red-800 border-red-200"
      case "Interne":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "Public":
        return "bg-green-100 text-green-800 border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const filteredDocuments = archivedDocuments.filter((doc) => {
    const matchesSearch =
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.reference.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesCategory = filterCategory === "all" || doc.category === filterCategory
    const matchesYear = filterYear === "all" || doc.originalDate.startsWith(filterYear)

    return matchesSearch && matchesCategory && matchesYear
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Archives Électroniques</h1>
              <p className="text-slate-600">Gestion et conservation des documents archivés</p>
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="outline">
                <RefreshCw className="mr-2 h-4 w-4" />
                Synchroniser
              </Button>
              <Button variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Rapport d'archivage
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Documents archivés</CardTitle>
              <Archive className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">{archiveStats.totalDocuments.toLocaleString()}</div>
              <p className="text-xs text-slate-600 mt-1">Total dans les archives</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Espace utilisé</CardTitle>
              <HardDrive className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">{archiveStats.totalSize}</div>
              <p className="text-xs text-slate-600 mt-1">{archiveStats.storageUsed}% de l'espace total</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Expirent bientôt</CardTitle>
              <AlertTriangle className="h-4 w-4 text-amber-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">{archiveStats.expiringDocuments}</div>
              <p className="text-xs text-slate-600 mt-1">Dans les 30 prochains jours</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Chiffrés</CardTitle>
              <Shield className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">
                {archiveStats.encryptedDocuments.toLocaleString()}
              </div>
              <p className="text-xs text-slate-600 mt-1">Documents sécurisés</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="bg-slate-100 p-1">
            <TabsTrigger value="documents" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
              Documents archivés
            </TabsTrigger>
            <TabsTrigger value="retention" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
              Règles de conservation
            </TabsTrigger>
            <TabsTrigger value="storage" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
              Gestion du stockage
            </TabsTrigger>
            <TabsTrigger value="audit" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
              Audit et conformité
            </TabsTrigger>
          </TabsList>

          <TabsContent value="documents">
            {/* Search and Filters */}
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm mb-6">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                    <Input
                      placeholder="Rechercher dans les archives..."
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
                      <SelectItem value="Contrat">Contrats</SelectItem>
                      <SelectItem value="Facture">Factures</SelectItem>
                      <SelectItem value="Correspondance">Correspondance</SelectItem>
                      <SelectItem value="RH">Ressources Humaines</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={filterYear} onValueChange={setFilterYear}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Toutes</SelectItem>
                      <SelectItem value="2024">2024</SelectItem>
                      <SelectItem value="2023">2023</SelectItem>
                      <SelectItem value="2022">2022</SelectItem>
                      <SelectItem value="2021">2021</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline">
                    <Filter className="mr-2 h-4 w-4" />
                    Filtres avancés
                  </Button>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <Label className="text-sm">Période d'archivage:</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" size="sm">
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {dateFrom ? format(dateFrom, "dd/MM/yyyy", { locale: fr }) : "Du"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar mode="single" selected={dateFrom} onSelect={setDateFrom} initialFocus />
                      </PopoverContent>
                    </Popover>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" size="sm">
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {dateTo ? format(dateTo, "dd/MM/yyyy", { locale: fr }) : "Au"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar mode="single" selected={dateTo} onSelect={setDateTo} initialFocus />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <div className="text-sm text-slate-600">{filteredDocuments.length} document(s) trouvé(s)</div>
                </div>
              </CardContent>
            </Card>

            {/* Documents Table */}
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Documents archivés</CardTitle>
                <CardDescription>Liste des documents conservés selon les règles de rétention</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Référence</TableHead>
                      <TableHead>Titre</TableHead>
                      <TableHead>Catégorie</TableHead>
                      <TableHead>Archivé le</TableHead>
                      <TableHead>Expire le</TableHead>
                      <TableHead>Taille</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead>Accès</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredDocuments.map((doc) => (
                      <TableRow key={doc.id} className="hover:bg-slate-50">
                        <TableCell className="font-medium">
                          <div className="flex items-center space-x-2">
                            <span>{doc.reference}</span>
                            {doc.isEncrypted && <Lock className="h-4 w-4 text-green-600" />}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium truncate max-w-xs">{doc.title}</p>
                            <div className="flex space-x-1 mt-1">
                              {doc.tags.slice(0, 2).map((tag, index) => (
                                <Badge key={index} variant="secondary" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{doc.category}</Badge>
                        </TableCell>
                        <TableCell>{doc.archivedDate}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <span>{doc.expiryDate}</span>
                            {doc.status === "Expire bientôt" && <AlertTriangle className="h-4 w-4 text-amber-600" />}
                          </div>
                        </TableCell>
                        <TableCell>{doc.size}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className={getStatusColor(doc.status)}>
                            {doc.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className={getAccessLevelColor(doc.accessLevel)}>
                            {doc.accessLevel}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-1">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Download className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <FolderOpen className="h-4 w-4" />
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

          <TabsContent value="retention">
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Règles de conservation</CardTitle>
                    <CardDescription>Configuration des périodes de rétention par catégorie</CardDescription>
                  </div>
                  <Button>
                    <Database className="mr-2 h-4 w-4" />
                    Nouvelle règle
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {retentionRules.map((rule) => (
                    <div key={rule.id} className="p-4 border border-slate-200 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-slate-900">{rule.name}</h3>
                        <div className="flex items-center space-x-2">
                          <Badge variant="outline">{rule.category}</Badge>
                          <Badge variant="outline">{rule.period}</Badge>
                          {rule.autoDelete ? (
                            <Badge className="bg-red-100 text-red-800">Auto-suppression</Badge>
                          ) : (
                            <Badge className="bg-blue-100 text-blue-800">Conservation</Badge>
                          )}
                        </div>
                      </div>
                      <p className="text-sm text-slate-600 mb-3">{rule.description}</p>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          Modifier
                        </Button>
                        <Button variant="outline" size="sm">
                          Appliquer
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="storage">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Utilisation du stockage</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Espace utilisé</span>
                        <span>{archiveStats.storageUsed}%</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{ width: `${archiveStats.storageUsed}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-slate-600">Espace total</p>
                        <p className="font-semibold">3.2 TB</p>
                      </div>
                      <div>
                        <p className="text-slate-600">Espace libre</p>
                        <p className="font-semibold">0.8 TB</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Maintenance</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Vérifier l'intégrité
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Database className="mr-2 h-4 w-4" />
                    Optimiser le stockage
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Trash2 className="mr-2 h-4 w-4" />
                    Nettoyer les fichiers expirés
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="audit">
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Audit et conformité</CardTitle>
                <CardDescription>Suivi des accès et vérification de la conformité</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <CheckCircle className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">Module d'audit</h3>
                  <p className="text-slate-600">Fonctionnalités d'audit et de conformité à implémenter</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
