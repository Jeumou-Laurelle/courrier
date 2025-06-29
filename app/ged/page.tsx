"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  HardDrive,
  Scan,
  Search,
  Grid3X3,
  List,
  Upload,
  Download,
  Eye,
  Edit,
  Trash2,
  Share2,
  Star,
  FolderOpen,
  File,
  FileText,
  ImageIcon,
  Video,
  Music,
  Archive,
  Filter,
  SortAsc,
  MoreHorizontal,
  Zap,
  Camera,
  Rotate3D,
  Crop,
  FileCheck,
  Users,
  Tag,
  Calendar,
} from "lucide-react"
import { TrendingUp } from "lucide-react"

export default function GEDPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [selectedItems, setSelectedItems] = useState<number[]>([])
  const [scanSettings, setScanSettings] = useState({
    dpi: 300,
    format: "PDF",
    color: "color",
    compression: 80,
    ocr: true,
    autoRotate: true,
    autoCrop: true,
  })
  const [isScanning, setIsScanning] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  const folders = [
    { id: 1, name: "Courriers entrants", count: 245, icon: FolderOpen, color: "bg-blue-100 text-blue-800" },
    { id: 2, name: "Contrats", count: 89, icon: FileText, color: "bg-green-100 text-green-800" },
    { id: 3, name: "Factures", count: 156, icon: File, color: "bg-orange-100 text-orange-800" },
    { id: 4, name: "Documents RH", count: 67, icon: Users, color: "bg-purple-100 text-purple-800" },
    { id: 5, name: "Archives 2023", count: 1234, icon: Archive, color: "bg-slate-100 text-slate-800" },
  ]

  const documents = [
    {
      id: 1,
      name: "Contrat_ABC_Corp_2024.pdf",
      type: "PDF",
      size: "2.4 MB",
      date: "2024-12-29",
      author: "Marie Dubois",
      tags: ["Contrat", "ABC Corp", "2024"],
      favorite: true,
      version: "v2.1",
      status: "Validé",
      ocrText: "Contrat de prestation de services entre ABC Corp et notre société...",
      thumbnail: "/placeholder.svg?height=120&width=120",
    },
    {
      id: 2,
      name: "Facture_2024_001234.pdf",
      type: "PDF",
      size: "1.8 MB",
      date: "2024-12-28",
      author: "Service Comptabilité",
      tags: ["Facture", "2024", "Comptabilité"],
      favorite: false,
      version: "v1.0",
      status: "En attente",
      ocrText: "Facture numéro 2024-001234 pour prestation de consulting...",
      thumbnail: "/placeholder.svg?height=120&width=120",
    },
    {
      id: 3,
      name: "Rapport_Activite_Q4.docx",
      type: "DOCX",
      size: "5.2 MB",
      date: "2024-12-27",
      author: "Pierre Durand",
      tags: ["Rapport", "Q4", "Activité"],
      favorite: true,
      version: "v3.0",
      status: "Brouillon",
      ocrText: "Rapport d'activité du quatrième trimestre 2024...",
      thumbnail: "/placeholder.svg?height=120&width=120",
    },
  ]

  const handleScan = async () => {
    setIsScanning(true)
    // Simulation du processus de numérisation
    setTimeout(() => {
      setIsScanning(false)
      // Ici on ajouterait le document numérisé à la liste
    }, 3000)
  }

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
      case "jpg":
      case "jpeg":
      case "png":
        return <ImageIcon className="h-8 w-8 text-purple-600" />
      case "mp4":
      case "avi":
        return <Video className="h-8 w-8 text-orange-600" />
      case "mp3":
      case "wav":
        return <Music className="h-8 w-8 text-pink-600" />
      default:
        return <File className="h-8 w-8 text-slate-600" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Validé":
        return "bg-green-100 text-green-800"
      case "En attente":
        return "bg-amber-100 text-amber-800"
      case "Brouillon":
        return "bg-slate-100 text-slate-800"
      default:
        return "bg-slate-100 text-slate-800"
    }
  }

  const filteredDocuments = documents.filter(
    (doc) =>
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.ocrText.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  return (
    <div className="p-8 bg-gradient-to-br from-slate-50 via-white to-blue-50/30 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
              <HardDrive className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                Gestion Électronique de Documents
              </h1>
              <p className="text-slate-600">Numérisation, organisation et recherche de documents</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
                  <Scan className="mr-2 h-4 w-4" />
                  Numériser
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle className="flex items-center space-x-2">
                    <Scan className="h-5 w-5 text-blue-600" />
                    <span>Numérisation de documents</span>
                  </DialogTitle>
                  <DialogDescription>
                    Configurez les paramètres de numérisation pour optimiser la qualité et la taille des fichiers
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-6 py-4">
                  {/* Paramètres de numérisation */}
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-slate-700 mb-2 block">Résolution (DPI)</label>
                        <Select
                          value={scanSettings.dpi.toString()}
                          onValueChange={(value) => setScanSettings({ ...scanSettings, dpi: Number.parseInt(value) })}
                        >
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
                        <label className="text-sm font-medium text-slate-700 mb-2 block">Format de sortie</label>
                        <Select
                          value={scanSettings.format}
                          onValueChange={(value) => setScanSettings({ ...scanSettings, format: value })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="PDF">PDF (Recommandé)</SelectItem>
                            <SelectItem value="JPEG">JPEG</SelectItem>
                            <SelectItem value="PNG">PNG</SelectItem>
                            <SelectItem value="TIFF">TIFF</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-slate-700 mb-2 block">Mode couleur</label>
                        <Select
                          value={scanSettings.color}
                          onValueChange={(value) => setScanSettings({ ...scanSettings, color: value })}
                        >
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
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-slate-700 mb-2 block">
                          Compression ({scanSettings.compression}%)
                        </label>
                        <Slider
                          value={[scanSettings.compression]}
                          onValueChange={(value) => setScanSettings({ ...scanSettings, compression: value[0] })}
                          max={100}
                          min={10}
                          step={10}
                          className="w-full"
                        />
                        <div className="flex justify-between text-xs text-slate-500 mt-1">
                          <span>Petite taille</span>
                          <span>Haute qualité</span>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="ocr"
                            checked={scanSettings.ocr}
                            onCheckedChange={(checked) => setScanSettings({ ...scanSettings, ocr: checked as boolean })}
                          />
                          <label htmlFor="ocr" className="text-sm font-medium text-slate-700">
                            OCR automatique
                          </label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="autoRotate"
                            checked={scanSettings.autoRotate}
                            onCheckedChange={(checked) =>
                              setScanSettings({ ...scanSettings, autoRotate: checked as boolean })
                            }
                          />
                          <label htmlFor="autoRotate" className="text-sm font-medium text-slate-700">
                            Rotation automatique
                          </label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="autoCrop"
                            checked={scanSettings.autoCrop}
                            onCheckedChange={(checked) =>
                              setScanSettings({ ...scanSettings, autoCrop: checked as boolean })
                            }
                          />
                          <label htmlFor="autoCrop" className="text-sm font-medium text-slate-700">
                            Recadrage automatique
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Aperçu des paramètres */}
                  <div className="bg-slate-50 rounded-lg p-4">
                    <h4 className="font-medium text-slate-900 mb-2">Aperçu de la configuration</h4>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-slate-600">Résolution:</span>
                        <span className="ml-2 font-medium">{scanSettings.dpi} DPI</span>
                      </div>
                      <div>
                        <span className="text-slate-600">Format:</span>
                        <span className="ml-2 font-medium">{scanSettings.format}</span>
                      </div>
                      <div>
                        <span className="text-slate-600">Couleur:</span>
                        <span className="ml-2 font-medium capitalize">{scanSettings.color}</span>
                      </div>
                      <div>
                        <span className="text-slate-600">Compression:</span>
                        <span className="ml-2 font-medium">{scanSettings.compression}%</span>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center space-x-4 text-sm">
                      {scanSettings.ocr && (
                        <Badge className="bg-blue-100 text-blue-800">
                          <FileCheck className="mr-1 h-3 w-3" />
                          OCR activé
                        </Badge>
                      )}
                      {scanSettings.autoRotate && (
                        <Badge className="bg-green-100 text-green-800">
                          <Rotate3D className="mr-1 h-3 w-3" />
                          Rotation auto
                        </Badge>
                      )}
                      {scanSettings.autoCrop && (
                        <Badge className="bg-purple-100 text-purple-800">
                          <Crop className="mr-1 h-3 w-3" />
                          Recadrage auto
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Boutons d'action */}
                  <div className="flex justify-end space-x-3">
                    <Button variant="outline">
                      <Camera className="mr-2 h-4 w-4" />
                      Aperçu
                    </Button>
                    <Button
                      onClick={handleScan}
                      disabled={isScanning}
                      className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                    >
                      {isScanning ? (
                        <>
                          <div className="mr-2 h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          Numérisation...
                        </>
                      ) : (
                        <>
                          <Scan className="mr-2 h-4 w-4" />
                          Démarrer
                        </>
                      )}
                    </Button>
                  </div>

                  {/* Barre de progression pendant la numérisation */}
                  {isScanning && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-600">Numérisation en cours...</span>
                        <span className="font-medium">67%</span>
                      </div>
                      <Progress value={67} className="h-2" />
                      <p className="text-xs text-slate-500">Traitement OCR et optimisation PDF en cours...</p>
                    </div>
                  )}
                </div>
              </DialogContent>
            </Dialog>
            <Button variant="outline">
              <Upload className="mr-2 h-4 w-4" />
              Importer
            </Button>
          </div>
        </div>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-indigo-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Total documents</p>
                <p className="text-3xl font-bold text-slate-900">12,847</p>
                <p className="text-sm text-emerald-600 flex items-center mt-1">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +15% ce mois
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                <FileText className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-lg bg-gradient-to-br from-emerald-50 to-green-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Numérisés aujourd'hui</p>
                <p className="text-3xl font-bold text-slate-900">156</p>
                <p className="text-sm text-emerald-600 flex items-center mt-1">
                  <Zap className="h-3 w-3 mr-1" />
                  OCR activé
                </p>
              </div>
              <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center">
                <Scan className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-50 to-violet-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Espace utilisé</p>
                <p className="text-3xl font-bold text-slate-900">2.4 TB</p>
                <p className="text-sm text-slate-600 mt-1">sur 5 TB</p>
              </div>
              <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center">
                <HardDrive className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-lg bg-gradient-to-br from-orange-50 to-amber-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Recherches OCR</p>
                <p className="text-3xl font-bold text-slate-900">1,234</p>
                <p className="text-sm text-orange-600 flex items-center mt-1">
                  <Search className="h-3 w-3 mr-1" />
                  Ce mois
                </p>
              </div>
              <div className="w-12 h-12 bg-orange-600 rounded-xl flex items-center justify-center">
                <Search className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar - Dossiers */}
        <div className="lg:col-span-1">
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FolderOpen className="h-5 w-5 text-blue-600" />
                <span>Dossiers</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {folders.map((folder) => (
                <div
                  key={folder.id}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <folder.icon className="h-4 w-4 text-slate-500" />
                    <span className="text-sm font-medium text-slate-700">{folder.name}</span>
                  </div>
                  <Badge className={folder.color}>{folder.count}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input
                      placeholder="Rechercher dans les documents et contenu OCR..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 bg-slate-50 border-slate-200 focus:bg-white"
                    />
                  </div>
                  <Button variant="outline" size="sm">
                    <Filter className="mr-2 h-4 w-4" />
                    Filtres
                  </Button>
                  <Button variant="outline" size="sm">
                    <SortAsc className="mr-2 h-4 w-4" />
                    Trier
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
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {/* Actions en lot */}
              {selectedItems.length > 0 && (
                <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-blue-900">
                      {selectedItems.length} document(s) sélectionné(s)
                    </span>
                    <div className="flex items-center space-x-2">
                      <Button size="sm" variant="outline">
                        <Download className="mr-2 h-4 w-4" />
                        Télécharger
                      </Button>
                      <Button size="sm" variant="outline">
                        <Share2 className="mr-2 h-4 w-4" />
                        Partager
                      </Button>
                      <Button size="sm" variant="outline">
                        <Archive className="mr-2 h-4 w-4" />
                        Archiver
                      </Button>
                      <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700 bg-transparent">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Supprimer
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {/* Vue grille */}
              {viewMode === "grid" && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredDocuments.map((doc) => (
                    <Card
                      key={doc.id}
                      className="border border-slate-200 hover:shadow-lg transition-all duration-200 cursor-pointer"
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-3">
                          <Checkbox
                            checked={selectedItems.includes(doc.id)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                setSelectedItems([...selectedItems, doc.id])
                              } else {
                                setSelectedItems(selectedItems.filter((id) => id !== doc.id))
                              }
                            }}
                          />
                          <div className="flex items-center space-x-1">
                            {doc.favorite && <Star className="h-4 w-4 text-yellow-500 fill-current" />}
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
                                  Modifier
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
                        </div>

                        <div className="flex items-center justify-center mb-4 bg-slate-50 rounded-lg p-4">
                          {getFileIcon(doc.type)}
                        </div>

                        <div className="space-y-2">
                          <h3 className="font-medium text-slate-900 truncate" title={doc.name}>
                            {doc.name}
                          </h3>
                          <div className="flex items-center justify-between text-sm text-slate-600">
                            <span>{doc.size}</span>
                            <Badge className={getStatusColor(doc.status)}>{doc.status}</Badge>
                          </div>
                          <div className="flex items-center space-x-2 text-xs text-slate-500">
                            <Calendar className="h-3 w-3" />
                            <span>{doc.date}</span>
                            <span>•</span>
                            <span>{doc.author}</span>
                          </div>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {doc.tags.slice(0, 2).map((tag, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                <Tag className="mr-1 h-2 w-2" />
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
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}

              {/* Vue liste */}
              {viewMode === "list" && (
                <div className="space-y-2">
                  {filteredDocuments.map((doc) => (
                    <div
                      key={doc.id}
                      className="flex items-center space-x-4 p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      <Checkbox
                        checked={selectedItems.includes(doc.id)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedItems([...selectedItems, doc.id])
                          } else {
                            setSelectedItems(selectedItems.filter((id) => id !== doc.id))
                          }
                        }}
                      />
                      <div className="flex-shrink-0">{getFileIcon(doc.type)}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2">
                          <h3 className="font-medium text-slate-900 truncate">{doc.name}</h3>
                          {doc.favorite && <Star className="h-4 w-4 text-yellow-500 fill-current" />}
                          <Badge className={getStatusColor(doc.status)}>{doc.status}</Badge>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-slate-600 mt-1">
                          <span>{doc.size}</span>
                          <span>{doc.date}</span>
                          <span>{doc.author}</span>
                          <span>Version {doc.version}</span>
                        </div>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {doc.tags.map((tag, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              <Tag className="mr-1 h-2 w-2" />
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Edit className="mr-2 h-4 w-4" />
                              Modifier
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
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
