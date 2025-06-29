"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Scan, Camera, FileText, RotateCcw, Crop, Download, Eye, Upload, CheckCircle } from "lucide-react"

interface ScanSettings {
  dpi: number
  format: "PDF" | "JPEG" | "PNG" | "TIFF"
  colorMode: "color" | "grayscale" | "bw"
  compression: number
  ocrEnabled: boolean
  autoRotate: boolean
  autoCrop: boolean
  language: string
}

interface ScanResult {
  id: string
  filename: string
  format: string
  size: string
  pages: number
  ocrText?: string
  confidence?: number
  processingTime: number
  timestamp: string
}

interface ScannerOCRProps {
  onScanComplete: (result: ScanResult) => void
  availableLanguages: Array<{ code: string; name: string }>
}

export function ScannerOCR({ onScanComplete, availableLanguages }: ScannerOCRProps) {
  const [settings, setSettings] = useState<ScanSettings>({
    dpi: 300,
    format: "PDF",
    colorMode: "color",
    compression: 80,
    ocrEnabled: true,
    autoRotate: true,
    autoCrop: true,
    language: "fr",
  })

  const [isScanning, setIsScanning] = useState(false)
  const [scanProgress, setScanProgress] = useState(0)
  const [currentStep, setCurrentStep] = useState("")
  const [scanResult, setScanResult] = useState<ScanResult | null>(null)
  const [showPreview, setShowPreview] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleScan = async () => {
    setIsScanning(true)
    setScanProgress(0)
    setCurrentStep("Initialisation du scanner...")

    try {
      // Simulation du processus de scan
      const steps = [
        { step: "Connexion au scanner...", duration: 500 },
        { step: "Configuration des paramètres...", duration: 300 },
        { step: "Acquisition de l'image...", duration: 2000 },
        { step: "Optimisation de l'image...", duration: 1000 },
        { step: "Génération du PDF...", duration: 800 },
      ]

      if (settings.ocrEnabled) {
        steps.push(
          { step: "Reconnaissance de caractères (OCR)...", duration: 3000 },
          { step: "Analyse du texte...", duration: 1000 },
        )
      }

      steps.push({ step: "Finalisation...", duration: 500 })

      let totalProgress = 0
      const progressIncrement = 100 / steps.length

      for (const { step, duration } of steps) {
        setCurrentStep(step)
        await new Promise((resolve) => setTimeout(resolve, duration))
        totalProgress += progressIncrement
        setScanProgress(Math.min(totalProgress, 100))
      }

      // Simulation du résultat
      const result: ScanResult = {
        id: `scan_${Date.now()}`,
        filename: `document_${new Date().toISOString().split("T")[0]}.${settings.format.toLowerCase()}`,
        format: settings.format,
        size: "2.4 MB",
        pages: 1,
        ocrText: settings.ocrEnabled
          ? "Ceci est un exemple de texte extrait par OCR. Le document contient des informations importantes concernant la correspondance d'entreprise. La qualité de reconnaissance dépend de la résolution et de la qualité du document original."
          : undefined,
        confidence: settings.ocrEnabled ? 94 : undefined,
        processingTime: steps.reduce((acc, step) => acc + step.duration, 0) / 1000,
        timestamp: new Date().toLocaleString(),
      }

      setScanResult(result)
      onScanComplete(result)
    } catch (error) {
      console.error("Erreur lors du scan:", error)
    } finally {
      setIsScanning(false)
      setCurrentStep("")
      setScanProgress(0)
    }
  }

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setIsScanning(true)
    setCurrentStep("Traitement du fichier uploadé...")

    try {
      // Simulation du traitement OCR sur fichier uploadé
      await new Promise((resolve) => setTimeout(resolve, 2000))

      const result: ScanResult = {
        id: `upload_${Date.now()}`,
        filename: file.name,
        format: file.type.split("/")[1].toUpperCase(),
        size: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
        pages: 1,
        ocrText: settings.ocrEnabled
          ? "Texte extrait du fichier uploadé. La reconnaissance OCR a été appliquée avec succès."
          : undefined,
        confidence: settings.ocrEnabled ? 89 : undefined,
        processingTime: 2,
        timestamp: new Date().toLocaleString(),
      }

      setScanResult(result)
      onScanComplete(result)
    } catch (error) {
      console.error("Erreur lors du traitement:", error)
    } finally {
      setIsScanning(false)
      setCurrentStep("")
    }
  }

  const getQualityLabel = (dpi: number) => {
    if (dpi <= 150) return "Rapide"
    if (dpi <= 300) return "Standard"
    if (dpi <= 600) return "Haute qualité"
    return "Très haute qualité"
  }

  const getCompressionLabel = (compression: number) => {
    if (compression <= 30) return "Petite taille"
    if (compression <= 70) return "Équilibré"
    return "Haute qualité"
  }

  return (
    <div className="space-y-6">
      {/* Interface de scan */}
      <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Scan className="h-5 w-5 text-blue-600" />
            <span>Numérisation et OCR</span>
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Paramètres de scan */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium">Résolution (DPI)</Label>
                <div className="mt-2 space-y-2">
                  <Slider
                    value={[settings.dpi]}
                    onValueChange={(value) => setSettings({ ...settings, dpi: value[0] })}
                    min={150}
                    max={1200}
                    step={150}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>150 DPI</span>
                    <span className="font-medium">
                      {settings.dpi} DPI ({getQualityLabel(settings.dpi)})
                    </span>
                    <span>1200 DPI</span>
                  </div>
                </div>
              </div>

              <div>
                <Label>Format de sortie</Label>
                <Select
                  value={settings.format}
                  onValueChange={(value: "PDF" | "JPEG" | "PNG" | "TIFF") =>
                    setSettings({ ...settings, format: value })
                  }
                >
                  <SelectTrigger className="mt-2">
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
                <Label>Mode couleur</Label>
                <Select
                  value={settings.colorMode}
                  onValueChange={(value: "color" | "grayscale" | "bw") =>
                    setSettings({ ...settings, colorMode: value })
                  }
                >
                  <SelectTrigger className="mt-2">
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
                <Label className="text-sm font-medium">
                  Compression ({settings.compression}% - {getCompressionLabel(settings.compression)})
                </Label>
                <div className="mt-2">
                  <Slider
                    value={[settings.compression]}
                    onValueChange={(value) => setSettings({ ...settings, compression: value[0] })}
                    min={10}
                    max={100}
                    step={10}
                    className="w-full"
                  />
                </div>
              </div>

              <div>
                <Label>Langue OCR</Label>
                <Select
                  value={settings.language}
                  onValueChange={(value) => setSettings({ ...settings, language: value })}
                >
                  <SelectTrigger className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {availableLanguages.map((lang) => (
                      <SelectItem key={lang.code} value={lang.code}>
                        {lang.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="ocr"
                    checked={settings.ocrEnabled}
                    onCheckedChange={(checked) => setSettings({ ...settings, ocrEnabled: checked as boolean })}
                  />
                  <Label htmlFor="ocr" className="text-sm">
                    OCR automatique
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="autoRotate"
                    checked={settings.autoRotate}
                    onCheckedChange={(checked) => setSettings({ ...settings, autoRotate: checked as boolean })}
                  />
                  <Label htmlFor="autoRotate" className="text-sm">
                    Rotation automatique
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="autoCrop"
                    checked={settings.autoCrop}
                    onCheckedChange={(checked) => setSettings({ ...settings, autoCrop: checked as boolean })}
                  />
                  <Label htmlFor="autoCrop" className="text-sm">
                    Recadrage automatique
                  </Label>
                </div>
              </div>
            </div>
          </div>

          {/* Aperçu des paramètres */}
          <div className="p-4 bg-slate-50 rounded-lg">
            <h4 className="font-medium text-slate-900 mb-3">Aperçu de la configuration</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <span className="text-slate-600">Résolution:</span>
                <span className="ml-2 font-medium">{settings.dpi} DPI</span>
              </div>
              <div>
                <span className="text-slate-600">Format:</span>
                <span className="ml-2 font-medium">{settings.format}</span>
              </div>
              <div>
                <span className="text-slate-600">Couleur:</span>
                <span className="ml-2 font-medium capitalize">{settings.colorMode}</span>
              </div>
              <div>
                <span className="text-slate-600">Compression:</span>
                <span className="ml-2 font-medium">{settings.compression}%</span>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {settings.ocrEnabled && (
                <Badge className="bg-blue-100 text-blue-800">
                  <FileText className="mr-1 h-3 w-3" />
                  OCR {settings.language.toUpperCase()}
                </Badge>
              )}
              {settings.autoRotate && (
                <Badge className="bg-green-100 text-green-800">
                  <RotateCcw className="mr-1 h-3 w-3" />
                  Rotation auto
                </Badge>
              )}
              {settings.autoCrop && (
                <Badge className="bg-purple-100 text-purple-800">
                  <Crop className="mr-1 h-3 w-3" />
                  Recadrage auto
                </Badge>
              )}
            </div>
          </div>

          {/* Actions de scan */}
          <div className="flex items-center justify-center space-x-4">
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
                  Démarrer le scan
                </>
              )}
            </Button>

            <Button variant="outline" onClick={() => fileInputRef.current?.click()} disabled={isScanning}>
              <Upload className="mr-2 h-4 w-4" />
              Importer fichier
            </Button>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,.pdf"
              onChange={handleFileUpload}
              className="hidden"
            />

            <Button variant="outline" disabled={isScanning}>
              <Camera className="mr-2 h-4 w-4" />
              Aperçu
            </Button>
          </div>

          {/* Barre de progression */}
          {isScanning && (
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">{currentStep}</span>
                <span className="font-medium">{Math.round(scanProgress)}%</span>
              </div>
              <Progress value={scanProgress} className="h-3" />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Résultat du scan */}
      {scanResult && (
        <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <span>Résultat de la numérisation</span>
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="font-medium text-slate-900">Informations du fichier</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Nom du fichier:</span>
                    <span className="font-medium">{scanResult.filename}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Format:</span>
                    <span className="font-medium">{scanResult.format}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Taille:</span>
                    <span className="font-medium">{scanResult.size}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Pages:</span>
                    <span className="font-medium">{scanResult.pages}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Temps de traitement:</span>
                    <span className="font-medium">{scanResult.processingTime}s</span>
                  </div>
                </div>
              </div>

              {scanResult.ocrText && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium text-slate-900">Texte extrait (OCR)</h4>
                    <div className="flex items-center space-x-2">
                      <Badge
                        className={
                          scanResult.confidence! >= 90
                            ? "bg-green-100 text-green-800"
                            : scanResult.confidence! >= 70
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-red-100 text-red-800"
                        }
                      >
                        {scanResult.confidence}% confiance
                      </Badge>
                    </div>
                  </div>
                  <Textarea
                    value={scanResult.ocrText}
                    readOnly
                    className="min-h-[120px] text-sm"
                    placeholder="Aucun texte détecté"
                  />
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-200">
              <div className="flex items-center space-x-2 text-sm text-slate-600">
                <span>Numérisé le {scanResult.timestamp}</span>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm" onClick={() => setShowPreview(true)}>
                  <Eye className="mr-2 h-4 w-4" />
                  Prévisualiser
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="mr-2 h-4 w-4" />
                  Télécharger
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Dialog de prévisualisation */}
      <Dialog open={showPreview} onOpenChange={setShowPreview}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Prévisualisation du document</DialogTitle>
            <DialogDescription>Aperçu du document numérisé</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="bg-gray-100 rounded-lg p-8 text-center">
              <FileText className="h-24 w-24 mx-auto mb-4 text-gray-400" />
              <p className="text-gray-600">Prévisualisation du document numérisé</p>
              <p className="text-sm text-gray-500 mt-2">
                {scanResult?.filename} - {scanResult?.format} - {scanResult?.size}
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
