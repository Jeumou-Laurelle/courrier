"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  FolderOpen,
  FileText,
  Search,
  Filter,
  Upload,
  Download,
  Eye,
  Edit,
  Trash2,
  Share2,
  Archive,
  Calendar,
  User,
  Scan,
  FileImage,
  FileIcon as FilePdf,
  FileSpreadsheet,
  Grid,
  List,
  Plus,
  MoreHorizontal,
  Settings,
  Zap,
  ScanLine,
  FileSearch,
  Copy,
  Move,
  Star,
} from "lucide-react"

export default function GED() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [selectedFolder, setSelectedFolder] = useState<string>("root")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedDocuments, setSelectedDocuments] = useState<number[]>([])
  const [scanProgress, setScanProgress] = useState(0)
  const [isScanning, setIsScanning] = useState(false)
  const [ocrProgress, setOcrProgress] = useState(0)
  const [isOcrProcessing, setIsOcrProcessing] = useState(false)

  const folders = [
    { id: "root", name: "Racine", parent: null, documentCount: 156 },
    { id: "contracts", name: "Contrats", parent: "root", documentCount: 45 },
    { id: "invoices", name: "Factures", parent: "root", documentCount: 78 },
    { id: "hr", name: "Ressources Humaines", parent: "root", documentCount: 23 },
    { id: "legal", name: "Juridique", parent: "root", documentCount: 10 },
    { id: "archive", name: "Archives", parent: "root", documentCount: 234 },
  ]

  const documents = [
    {
      id: 1,
      name: "Contrat_ABC_2024.pdf",
      type: "pdf",
      size: "2.4 MB",
      createdDate: "2024-12-29",
      modifiedDate: "2024-12-29",
      author: "Pierre Durand",
      folder: "contracts",
      tags: ["Contrat", "Client ABC", "2024"],
      isOcrProcessed: true,
      ocrText: "Contrat de prestation de services entre LuvviX et ABC Corp...",
      thumbnail: "/placeholder.svg?height=120&width=120",
      isStarred: true,
      version: "1.2",
    },
    {
      id: 2,
      name: "Facture_001234.pdf",
      type: "pdf",
      size: "1.8 MB",
      createdDate: "2024-12-28",
      modifiedDate: "2024-12-28",
      author: "Sophie Leroy",
      folder: "invoices",
      tags: ["Facture", "Décembre", "Payée"],
      isOcrProcessed: true,
      ocrText: "Facture n°001234 pour prestation de consulting...",
      thumbnail: "/placeholder.svg?height=120&width=120",
      isStarred: false,
      version: "1.0",
    },
    {
      id: 3,
      name: "Rapport_Activite_Q4.docx",
      type: "document",
      size: "3.2 MB",
      createdDate: "2024-12-27",
      modifiedDate: "2024-12-29",
      author: "Jean Martin",
      folder: "root",
      tags: ["Rapport", "Q4", "Activité"],
      isOcrProcessed: false,
      ocrText: "",
      thumbnail: "/placeholder.svg?height=120&width=120",
      isStarred: true,
      version: "2.1",
    },
    {
      id: 4,
      name: "Scan_Document_001.pdf",
      type: "pdf",
      size: "5.1 MB",
      createdDate: "2024-12-29",
      modifiedDate: "2024-12-29",
      author: "Scanner",
      folder: "root",
      tags: ["Scanné", "En cours"],
      isOcrProcessed: false,
      ocrText: "",
      thumbnail: "/placeholder.svg?height=120&width=120",
      isStarred: false,
      version: "1.0",
    },
  ]

  const getFileIcon = (type: string) => {
    switch (type) {
      case "pdf":
        return <FilePdf className="h-8 w-8 text-red-600" />
      case "image":
        return <FileImage className="h-8 w-8 text-blue-600" />
      case "spreadsheet":
        return <FileSpreadsheet className="h-8 w-8 text-green-600" />
      default:
        return <FileText className="h-8 w-8 text-slate-600" />
    }
  }

  const handleScan = async () => {
    setIsScanning(true)
    setScanProgress(0)

    // Simulation du processus de scan
    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsScanning(false)
          // Démarrer l'OCR automatiquement après le scan
          handleOCR()
          return 100
        }
        return prev + 10
      })
    }, 300)
  }

  const handleOCR = async () => {
    setIsOcrProcessing(true)
    setOcrProgress(0)

    // Simulation du processus OCR
    const interval = setInterval(() => {
      setOcrProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsOcrProcessing(false)
          return 100
        }
        return prev + 15
      })
    }, 400)
  }

  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch =
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.ocrText.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesFolder = selectedFolder === "root" || doc.folder === selectedFolder
    return matchesSearch && matchesFolder
  })

  const toggleDocumentSelection = (docId: number) => {
    setSelectedDocuments((prev) => (prev.includes(docId) ? prev.filter((id) => id !== docId) : [...prev, docId]))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Gestion Électronique de Documents</h1>
              <p className="text-slate-600">Organisez, numérisez et recherchez vos documents</p>
            </div>
            <div className="flex items-center space-x-3">
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                    <Scan className="mr-2 h-4 w-4" />
                    Scanner Document
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Numérisation de Document</DialogTitle>
                    <DialogDescription>
                      Configurez les paramètres de numérisation pour un PDF optimisé
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-6 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Qualité de scan</Label>
                        <Select defaultValue="300">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="150">150 DPI (Rapide)</SelectItem>
                            <SelectItem value="300">300 DPI (Standard)</SelectItem>
                            <SelectItem value="600">600 DPI (Haute qualité)</SelectItem>
                            <SelectItem value="1200">1200 DPI (Très haute qualité)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>Format de sortie</Label>
                        <Select defaultValue="pdf-optimized">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pdf-optimized">PDF Optimisé</SelectItem>
                            <SelectItem value="pdf-standard">PDF Standard</SelectItem>
                            <SelectItem value="jpg">JPEG</SelectItem>
                            <SelectItem value="png">PNG</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Mode couleur</Label>
                        <Select defaultValue="color">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="color">Couleur</SelectItem>
                            <SelectItem value="grayscale">Niveaux de gris</SelectItem>
                            <SelectItem value="bw">Noir et blanc</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>Dossier de destination</Label>
                        <Select defaultValue="root">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {folders.map((folder) => (
                              <SelectItem key={folder.id} value={folder.id}>
                                {folder.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="auto-rotate" defaultChecked />
                        <Label htmlFor="auto-rotate">Rotation automatique</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="auto-crop" defaultChecked />
                        <Label htmlFor="auto-crop">Recadrage automatique</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="ocr-enabled" defaultChecked />
                        <Label htmlFor="ocr-enabled">Activer l'OCR (reconnaissance de caractères)</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="compress" defaultChecked />
                        <Label htmlFor="compress">Compression avancée pour réduire la taille</Label>
                      </div>
                    </div>

                    {(isScanning || isOcrProcessing) && (
                      <div className="space-y-4">
                        {isScanning && (
                          <div>
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium">Numérisation en cours...</span>
                              <span className="text-sm text-slate-600">{scanProgress}%</span>
                            </div>
                            <Progress value={scanProgress} className="h-2" />
                          </div>
                        )}
                        {isOcrProcessing && (
                          <div>
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium">Traitement OCR...</span>
                              <span className="text-sm text-slate-600">{ocrProgress}%</span>
                            </div>
                            <Progress value={ocrProgress} className="h-2" />
                          </div>
                        )}
                      </div>
                    )}

                    <div className="flex justify-end space-x-2">
                      <Button variant="outline">Annuler</Button>
                      <Button onClick={handleScan} disabled={isScanning || isOcrProcessing}>
                        {isScanning ? "Numérisation..." : "Démarrer la numérisation"}
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>

              <Button variant="outline">
                <Upload className="mr-2 h-4 w-4" />
                Importer
              </Button>

              <Button variant="outline">
                <Plus className="mr-2 h-4 w-4" />
                Nouveau dossier
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Total Documents</CardTitle>
              <FileText className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">1,247</div>
              <p className="text-xs text-slate-600 mt-1">+12% ce mois-ci</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Espace Utilisé</CardTitle>
              <Archive className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">2.4 GB</div>
              <p className="text-xs text-slate-600 mt-1">sur 10 GB disponibles</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Documents OCR</CardTitle>
              <ScanLine className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">892</div>
              <p className="text-xs text-slate-600 mt-1">71% des documents</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Scans ce mois</CardTitle>
              <Scan className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">156</div>
              <p className="text-xs text-slate-600 mt-1">+23% vs mois dernier</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Folders */}
          <div className="lg:col-span-1">
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FolderOpen className="mr-2 h-5 w-5" />
                  Dossiers
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {folders.map((folder) => (
                  <div
                    key={folder.id}
                    className={`flex items-center justify-between p-2 rounded-lg cursor-pointer transition-colors ${
                      selectedFolder === folder.id ? "bg-blue-50 text-blue-700" : "hover:bg-slate-50"
                    }`}
                    onClick={() => setSelectedFolder(folder.id)}
                  >
                    <div className="flex items-center space-x-2">
                      <FolderOpen className="h-4 w-4" />
                      <span className="text-sm font-medium">{folder.name}</span>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {folder.documentCount}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm mt-6">
              <CardHeader>
                <CardTitle className="text-lg">Actions rapides</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start bg-gradient-to-r from-blue-600 to-blue-700">
                  <FileSearch className="mr-2 h-4 w-4" />
                  Recherche OCR
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Zap className="mr-2 h-4 w-4" />
                  Traitement par lot
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Archive className="mr-2 h-4 w-4" />
                  Archivage auto
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Settings className="mr-2 h-4 w-4" />
                  Paramètres GED
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Search and Filters */}
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm mb-6">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                    <Input
                      placeholder="Rechercher dans les noms, contenu OCR, tags..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Button variant="outline">
                    <Filter className="mr-2 h-4 w-4" />
                    Filtres
                  </Button>
                  <div className="flex border rounded-lg">
                    <Button
                      variant={viewMode === "grid" ? "default" : "ghost"}
                      size="sm"
                      onClick={() => setViewMode("grid")}
                      className="rounded-r-none"
                    >
                      <Grid className="h-4 w-4" />
                    </Button>
                    <Button
                      variant={viewMode === "list" ? "default" : "ghost"}
                      size="sm"
                      onClick={() => setViewMode("list")}
                      className="rounded-l-none"
                    >
                      <List className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {selectedDocuments.length > 0 && (
                  <div className="flex items-center space-x-2 p-3 bg-blue-50 rounded-lg">
                    <span className="text-sm font-medium text-blue-800">
                      {selectedDocuments.length} document(s) sélectionné(s)
                    </span>
                    <div className="flex space-x-1 ml-auto">
                      <Button size="sm" variant="outline">
                        <Download className="mr-1 h-3 w-3" />
                        Télécharger
                      </Button>
                      <Button size="sm" variant="outline">
                        <Move className="mr-1 h-3 w-3" />
                        Déplacer
                      </Button>
                      <Button size="sm" variant="outline">
                        <Copy className="mr-1 h-3 w-3" />
                        Copier
                      </Button>
                      <Button size="sm" variant="outline">
                        <Archive className="mr-1 h-3 w-3" />
                        Archiver
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Documents Grid/List */}
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Documents</CardTitle>
                    <CardDescription>{filteredDocuments.length} documents trouvés</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {viewMode === "grid" ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredDocuments.map((doc) => (
                      <div
                        key={doc.id}
                        className={`p-4 border rounded-lg cursor-pointer transition-all hover:shadow-md ${
                          selectedDocuments.includes(doc.id) ? "border-blue-500 bg-blue-50" : "border-slate-200"
                        }`}
                        onClick={() => toggleDocumentSelection(doc.id)}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center space-x-2">
                            {getFileIcon(doc.type)}
                            {doc.isStarred && <Star className="h-4 w-4 text-yellow-500 fill-current" />}
                          </div>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm" onClick={(e) => e.stopPropagation()}>
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                              <DropdownMenuItem>
                                <Eye className="mr-2 h-4 w-4" />
                                Prévisualiser
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Download className="mr-2 h-4 w-4" />
                                Télécharger
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Edit className="mr-2 h-4 w-4" />
                                Modifier
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Share2 className="mr-2 h-4 w-4" />
                                Partager
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-red-600">
                                <Trash2 className="mr-2 h-4 w-4" />
                                Supprimer
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>

                        <div className="mb-3">
                          <h3 className="font-medium text-slate-900 truncate">{doc.name}</h3>
                          <p className="text-sm text-slate-600">
                            v{doc.version} • {doc.size}
                          </p>
                        </div>

                        <div className="space-y-2 mb-3">
                          <div className="flex items-center text-xs text-slate-500">
                            <User className="mr-1 h-3 w-3" />
                            {doc.author}
                          </div>
                          <div className="flex items-center text-xs text-slate-500">
                            <Calendar className="mr-1 h-3 w-3" />
                            {doc.modifiedDate}
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-1 mb-3">
                          {doc.tags.slice(0, 2).map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                          {doc.tags.length > 2 && (
                            <Badge variant="secondary" className="text-xs">
                              +{doc.tags.length - 2}
                            </Badge>
                          )}
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            {doc.isOcrProcessed ? (
                              <Badge className="bg-green-100 text-green-800 text-xs">
                                <FileSearch className="mr-1 h-3 w-3" />
                                OCR
                              </Badge>
                            ) : (
                              <Badge variant="outline" className="text-xs">
                                Sans OCR
                              </Badge>
                            )}
                          </div>
                          <Checkbox
                            checked={selectedDocuments.includes(doc.id)}
                            onChange={() => toggleDocumentSelection(doc.id)}
                            onClick={(e) => e.stopPropagation()}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-2">
                    {filteredDocuments.map((doc) => (
                      <div
                        key={doc.id}
                        className={`flex items-center space-x-4 p-4 border rounded-lg cursor-pointer transition-all hover:bg-slate-50 ${
                          selectedDocuments.includes(doc.id) ? "border-blue-500 bg-blue-50" : "border-slate-200"
                        }`}
                        onClick={() => toggleDocumentSelection(doc.id)}
                      >
                        <Checkbox
                          checked={selectedDocuments.includes(doc.id)}
                          onChange={() => toggleDocumentSelection(doc.id)}
                          onClick={(e) => e.stopPropagation()}
                        />

                        <div className="flex items-center space-x-3">
                          {getFileIcon(doc.type)}
                          {doc.isStarred && <Star className="h-4 w-4 text-yellow-500 fill-current" />}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-1">
                            <h3 className="font-medium text-slate-900 truncate">{doc.name}</h3>
                            <span className="text-sm text-slate-500">v{doc.version}</span>
                          </div>
                          <div className="flex items-center space-x-4 text-sm text-slate-600">
                            <span>{doc.size}</span>
                            <span>{doc.author}</span>
                            <span>{doc.modifiedDate}</span>
                          </div>
                        </div>

                        <div className="flex items-center space-x-2">
                          {doc.tags.slice(0, 3).map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        <div className="flex items-center space-x-2">
                          {doc.isOcrProcessed ? (
                            <Badge className="bg-green-100 text-green-800 text-xs">
                              <FileSearch className="mr-1 h-3 w-3" />
                              OCR
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="text-xs">
                              Sans OCR
                            </Badge>
                          )}
                        </div>

                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm" onClick={(e) => e.stopPropagation()}>
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent>
                            <DropdownMenuItem>
                              <Eye className="mr-2 h-4 w-4" />
                              Prévisualiser
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Download className="mr-2 h-4 w-4" />
                              Télécharger
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Edit className="mr-2 h-4 w-4" />
                              Modifier
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Share2 className="mr-2 h-4 w-4" />
                              Partager
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-red-600">
                              <Trash2 className="mr-2 h-4 w-4" />
                              Supprimer
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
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
