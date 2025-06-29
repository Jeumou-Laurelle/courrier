"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  FolderOpen,
  FileText,
  ImageIcon,
  Video,
  Music,
  Search,
  Filter,
  Upload,
  Scan,
  Download,
  Eye,
  Edit,
  Trash2,
  Share2,
  Copy,
  Move,
  Calendar,
  HardDrive,
  Zap,
  Plus,
  Grid3X3,
  List,
  SortAsc,
  MoreHorizontal,
  Folder,
  Star,
} from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export default function GED() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [selectedFolder, setSelectedFolder] = useState<string>("root")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedItems, setSelectedItems] = useState<number[]>([])
  const [scannerDialog, setScannerDialog] = useState(false)
  const [scanProgress, setScanProgress] = useState(0)
  const [isScanning, setIsScanning] = useState(false)

  const folders = [
    { id: "root", name: "Racine", parent: null, path: "/" },
    { id: "courrier", name: "Courrier", parent: "root", path: "/Courrier" },
    { id: "contrats", name: "Contrats", parent: "root", path: "/Contrats" },
    { id: "factures", name: "Factures", parent: "root", path: "/Factures" },
    { id: "rh", name: "Ressources Humaines", parent: "root", path: "/RH" },
    { id: "juridique", name: "Juridique", parent: "root", path: "/Juridique" },
    { id: "archives", name: "Archives", parent: "root", path: "/Archives" },
  ]

  const documents = [
    {
      id: 1,
      name: "Contrat_ABC_Corp_2024.pdf",
      type: "PDF",
      size: "2.4 MB",
      folder: "contrats",
      createdDate: "2024-12-29",
      modifiedDate: "2024-12-29",
      author: "Pierre Durand",
      tags: ["contrat", "2024", "abc-corp"],
      isStarred: true,
      hasOCR: true,
      ocrText: "Contrat de prestation de services entre LuvviX et ABC Corp...",
      thumbnail: "/placeholder.svg?height=100&width=100",
    },
    {
      id: 2,
      name: "Facture_2024_001234.pdf",
      type: "PDF",
      size: "1.8 MB",
      folder: "factures",
      createdDate: "2024-12-28",
      modifiedDate: "2024-12-28",
      author: "Service Comptabilité",
      tags: ["facture", "2024", "comptabilité"],
      isStarred: false,
      hasOCR: true,
      ocrText: "Facture n°2024-001234 - Montant: 15,000€ HT...",
      thumbnail: "/placeholder.svg?height=100&width=100",
    },
    {
      id: 3,
      name: "Note_Service_Qualite.docx",
      type: "DOCX",
      size: "856 KB",
      folder: "courrier",
      createdDate: "2024-12-27",
      modifiedDate: "2024-12-29",
      author: "Marie Dubois",
      tags: ["note", "qualité", "procédure"],
      isStarred: false,
      hasOCR: false,
      ocrText: "",
      thumbnail: "/placeholder.svg?height=100&width=100",
    },
    {
      id: 4,
      name: "Rapport_Audit_2024.pdf",
      type: "PDF",
      size: "5.2 MB",
      folder: "juridique",
      createdDate: "2024-12-26",
      modifiedDate: "2024-12-26",
      author: "Cabinet Audit",
      tags: ["audit", "2024", "conformité"],
      isStarred: true,
      hasOCR: true,
      ocrText: "Rapport d'audit de conformité pour l'année 2024...",
      thumbnail: "/placeholder.svg?height=100&width=100",
    },
    {
      id: 5,
      name: "Organigramme_2024.png",
      type: "PNG",
      size: "1.2 MB",
      folder: "rh",
      createdDate: "2024-12-25",
      modifiedDate: "2024-12-25",
      author: "Service RH",
      tags: ["organigramme", "rh", "2024"],
      isStarred: false,
      hasOCR: false,
      ocrText: "",
      thumbnail: "/placeholder.svg?height=100&width=100",
    },
  ]

  const getFileIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case "pdf":
        return <FileText className="h-8 w-8 text-red-600" />
      case "docx":
      case "doc":
        return <FileText className="h-8 w-8 text-blue-600" />
      case "xlsx":
      case "xls":
        return <FileText className="h-8 w-8 text-green-600" />
      case "png":
      case "jpg":
      case "jpeg":
        return <ImageIcon className="h-8 w-8 text-purple-600" />
      case "mp4":
      case "avi":
        return <Video className="h-8 w-8 text-orange-600" />
      case "mp3":
      case "wav":
        return <Music className="h-8 w-8 text-pink-600" />
      default:
        return <FileText className="h-8 w-8 text-slate-600" />
    }
  }

  const getCurrentFolder = () => {
    return folders.find((f) => f.id === selectedFolder) || folders[0]
  }

  const getDocumentsInFolder = () => {
    return documents.filter((doc) => doc.folder === selectedFolder)
  }

  const filteredDocuments = getDocumentsInFolder().filter(
    (doc) =>
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (doc.hasOCR && doc.ocrText.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  const handleScanDocument = async () => {
    setIsScanning(true)
    setScanProgress(0)

    // Simulation du processus de scan
    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsScanning(false)
          setScannerDialog(false)
          // Ici, on ajouterait le document scanné à la liste
          return 100
        }
        return prev + 10
      })
    }, 500)
  }

  const toggleItemSelection = (id: number) => {
    setSelectedItems((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  const stats = [
    {
      title: "Documents totaux",
      value: "1,247",
      icon: FileText,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Espace utilisé",
      value: "45.2 GB",
      icon: HardDrive,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "Documents OCR",
      value: "892",
      icon: Zap,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      title: "Dossiers",
      value: "156",
      icon: FolderOpen,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
  ]

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Gestion Électronique de Documents</h1>
          <p className="text-slate-600">Organisez, recherchez et gérez vos documents numériques</p>
        </div>
        <div className="flex items-center space-x-3">
          <Dialog open={scannerDialog} onOpenChange={setScannerDialog}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800">
                <Scan className="mr-2 h-4 w-4" />
                Scanner document
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Scanner un document</DialogTitle>
                <DialogDescription>
                  Numérisez un document avec reconnaissance automatique de caractères (OCR)
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-6 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Nom du document</Label>
                    <Input placeholder="Nom du document..." />
                  </div>
                  <div>
                    <Label>Dossier de destination</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner un dossier..." />
                      </SelectTrigger>
                      <SelectContent>
                        {folders
                          .filter((f) => f.id !== "root")
                          .map((folder) => (
                            <SelectItem key={folder.id} value={folder.id}>
                              {folder.name}
                            </SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Qualité de scan</Label>
                    <Select defaultValue="high">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Basse (150 DPI)</SelectItem>
                        <SelectItem value="medium">Moyenne (300 DPI)</SelectItem>
                        <SelectItem value="high">Haute (600 DPI)</SelectItem>
                        <SelectItem value="ultra">Ultra (1200 DPI)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Format de sortie</Label>
                    <Select defaultValue="pdf">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pdf">PDF (Optimisé)</SelectItem>
                        <SelectItem value="pdf-searchable">PDF Recherchable (OCR)</SelectItem>
                        <SelectItem value="jpg">JPEG</SelectItem>
                        <SelectItem value="png">PNG</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="ocr" defaultChecked />
                    <Label htmlFor="ocr">Activer la reconnaissance de caractères (OCR)</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="optimize" defaultChecked />
                    <Label htmlFor="optimize">Optimiser la taille du fichier</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="auto-rotate" />
                    <Label htmlFor="auto-rotate">Rotation automatique</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="auto-crop" />
                    <Label htmlFor="auto-crop">Recadrage automatique</Label>
                  </div>
                </div>

                {isScanning && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Numérisation en cours...</span>
                      <span className="text-sm text-slate-600">{scanProgress}%</span>
                    </div>
                    <Progress value={scanProgress} className="h-2" />
                    <p className="text-sm text-slate-600">
                      {scanProgress < 30 && "Initialisation du scanner..."}
                      {scanProgress >= 30 && scanProgress < 60 && "Numérisation du document..."}
                      {scanProgress >= 60 && scanProgress < 90 && "Traitement OCR en cours..."}
                      {scanProgress >= 90 && "Optimisation et sauvegarde..."}
                    </p>
                  </div>
                )}

                <div className="flex justify-end space-x-2">
                  <Button variant="outline" disabled={isScanning}>
                    Annuler
                  </Button>
                  <Button onClick={handleScanDocument} disabled={isScanning}>
                    {isScanning ? "Numérisation..." : "Démarrer le scan"}
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
          <Button variant="outline">
            <Upload className="mr-2 h-4 w-4" />
            Importer fichiers
          </Button>
          <Button variant="outline">
            <Plus className="mr-2 h-4 w-4" />
            Nouveau dossier
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title} className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">{stat.title}</CardTitle>
              <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar - Folders */}
        <div className="lg:col-span-1">
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FolderOpen className="h-5 w-5" />
                <span>Dossiers</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="space-y-1">
                {folders.map((folder) => (
                  <button
                    key={folder.id}
                    onClick={() => setSelectedFolder(folder.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-slate-50 transition-colors ${
                      selectedFolder === folder.id ? "bg-blue-50 border-r-2 border-blue-600" : ""
                    }`}
                  >
                    <Folder
                      className={`h-4 w-4 ${selectedFolder === folder.id ? "text-blue-600" : "text-slate-600"}`}
                    />
                    <span
                      className={`text-sm ${selectedFolder === folder.id ? "font-medium text-blue-900" : "text-slate-700"}`}
                    >
                      {folder.name}
                    </span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Toolbar */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                    <Input
                      placeholder="Rechercher dans les documents, tags, contenu OCR..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 w-96"
                    />
                  </div>
                  <Button variant="outline" size="sm">
                    <Filter className="mr-2 h-4 w-4" />
                    Filtres
                  </Button>
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant={viewMode === "grid" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                  >
                    <Grid3X3 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                  >
                    <List className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <SortAsc className="mr-2 h-4 w-4" />
                    Trier
                  </Button>
                </div>
              </div>

              {/* Breadcrumb */}
              <div className="flex items-center space-x-2 text-sm text-slate-600">
                <FolderOpen className="h-4 w-4" />
                <span>{getCurrentFolder().path}</span>
                <Badge variant="outline" className="ml-2">
                  {filteredDocuments.length} document(s)
                </Badge>
              </div>

              {/* Bulk Actions */}
              {selectedItems.length > 0 && (
                <div className="flex items-center space-x-2 mt-4 p-3 bg-blue-50 rounded-lg">
                  <span className="text-sm font-medium text-blue-900">
                    {selectedItems.length} élément(s) sélectionné(s)
                  </span>
                  <div className="flex space-x-2 ml-auto">
                    <Button size="sm" variant="outline">
                      <Download className="mr-2 h-4 w-4" />
                      Télécharger
                    </Button>
                    <Button size="sm" variant="outline">
                      <Move className="mr-2 h-4 w-4" />
                      Déplacer
                    </Button>
                    <Button size="sm" variant="outline">
                      <Copy className="mr-2 h-4 w-4" />
                      Copier
                    </Button>
                    <Button size="sm" variant="outline">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Supprimer
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Documents */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardContent className="p-6">
              {viewMode === "grid" ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredDocuments.map((doc) => (
                    <div
                      key={doc.id}
                      className={`relative group p-4 border rounded-lg hover:shadow-md transition-all cursor-pointer ${
                        selectedItems.includes(doc.id) ? "border-blue-500 bg-blue-50" : "border-slate-200"
                      }`}
                      onClick={() => toggleItemSelection(doc.id)}
                    >
                      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm" onClick={(e) => e.stopPropagation()}>
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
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
                              Renommer
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Share2 className="mr-2 h-4 w-4" />
                              Partager
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-red-600">
                              <Trash2 className="mr-2 h-4 w-4" />
                              Supprimer
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>

                      {doc.isStarred && <Star className="absolute top-2 left-2 h-4 w-4 text-yellow-500 fill-current" />}

                      <div className="flex flex-col items-center space-y-3">
                        <div className="relative">
                          {getFileIcon(doc.type)}
                          {doc.hasOCR && (
                            <div className="absolute -bottom-1 -right-1 bg-green-500 rounded-full p-1">
                              <Zap className="h-3 w-3 text-white" />
                            </div>
                          )}
                        </div>
                        <div className="text-center w-full">
                          <p className="font-medium text-sm truncate" title={doc.name}>
                            {doc.name}
                          </p>
                          <p className="text-xs text-slate-600">{doc.size}</p>
                        </div>
                        <div className="flex flex-wrap gap-1 justify-center">
                          {doc.tags.slice(0, 2).map((tag) => (
                            <Badge key={tag} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                          {doc.tags.length > 2 && (
                            <Badge variant="outline" className="text-xs">
                              +{doc.tags.length - 2}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-12">
                        <Checkbox
                          checked={selectedItems.length === filteredDocuments.length}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setSelectedItems(filteredDocuments.map((doc) => doc.id))
                            } else {
                              setSelectedItems([])
                            }
                          }}
                        />
                      </TableHead>
                      <TableHead>Nom</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Taille</TableHead>
                      <TableHead>Auteur</TableHead>
                      <TableHead>Modifié</TableHead>
                      <TableHead>Tags</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredDocuments.map((doc) => (
                      <TableRow key={doc.id} className="hover:bg-slate-50">
                        <TableCell>
                          <Checkbox
                            checked={selectedItems.includes(doc.id)}
                            onCheckedChange={() => toggleItemSelection(doc.id)}
                          />
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-3">
                            <div className="relative">
                              {getFileIcon(doc.type)}
                              {doc.hasOCR && (
                                <div className="absolute -bottom-1 -right-1 bg-green-500 rounded-full p-0.5">
                                  <Zap className="h-2 w-2 text-white" />
                                </div>
                              )}
                            </div>
                            <div>
                              <div className="flex items-center space-x-2">
                                <span className="font-medium">{doc.name}</span>
                                {doc.isStarred && <Star className="h-4 w-4 text-yellow-500 fill-current" />}
                              </div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{doc.type}</Badge>
                        </TableCell>
                        <TableCell>{doc.size}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Avatar className="h-6 w-6">
                              <AvatarFallback className="text-xs">
                                {doc.author
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <span className="text-sm">{doc.author}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Calendar className="h-4 w-4 text-slate-400" />
                            <span className="text-sm">{doc.modifiedDate}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            {doc.tags.slice(0, 2).map((tag) => (
                              <Badge key={tag} variant="outline" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                            {doc.tags.length > 2 && (
                              <Badge variant="outline" className="text-xs">
                                +{doc.tags.length - 2}
                              </Badge>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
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
                                Renommer
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Share2 className="mr-2 h-4 w-4" />
                                Partager
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="text-red-600">
                                <Trash2 className="mr-2 h-4 w-4" />
                                Supprimer
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}

              {filteredDocuments.length === 0 && (
                <div className="text-center py-12">
                  <FolderOpen className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">Aucun document trouvé</h3>
                  <p className="text-slate-600">
                    {searchQuery ? "Aucun document ne correspond à votre recherche" : "Ce dossier est vide"}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
