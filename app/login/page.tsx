"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/components/auth-provider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { FileText, Mail, Lock, User, AlertCircle, Loader2 } from "lucide-react"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const { login, isLoading } = useAuth()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!email || !password) {
      setError("Veuillez remplir tous les champs")
      return
    }

    const success = await login(email, password)
    if (success) {
      router.push("/")
    } else {
      setError("Email ou mot de passe incorrect")
    }
  }

  const demoAccounts = [
    {
      email: "admin@luvvix.com",
      password: "admin123",
      role: "Administrateur",
      description: "Accès complet au système",
      color: "bg-red-100 text-red-800",
    },
    {
      email: "manager@luvvix.com",
      password: "manager123",
      role: "Gestionnaire",
      description: "Gestion des courriers et validation",
      color: "bg-blue-100 text-blue-800",
    },
    {
      email: "user@luvvix.com",
      password: "user123",
      role: "Utilisateur",
      description: "Consultation et traitement",
      color: "bg-green-100 text-green-800",
    },
    {
      email: "viewer@luvvix.com",
      password: "viewer123",
      role: "Lecteur",
      description: "Consultation uniquement",
      color: "bg-gray-100 text-gray-800",
    },
  ]

  const fillDemo = (email: string, password: string) => {
    setEmail(email)
    setPassword(password)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Section gauche - Branding */}
        <div className="flex flex-col justify-center space-y-8">
          <div className="text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start space-x-3 mb-6">
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-lg">
                <FileText className="h-7 w-7 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">LuvviX Courrier</h1>
                <p className="text-gray-600">Gestion Électronique de Correspondance</p>
              </div>
            </div>

            <div className="space-y-4 text-gray-600">
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-blue-600" />
                <span>Gestion complète des courriers entrants et sortants</span>
              </div>
              <div className="flex items-center space-x-3">
                <FileText className="h-5 w-5 text-blue-600" />
                <span>Numérisation et OCR automatique</span>
              </div>
              <div className="flex items-center space-x-3">
                <User className="h-5 w-5 text-blue-600" />
                <span>Workflows de validation et signature électronique</span>
              </div>
              <div className="flex items-center space-x-3">
                <Lock className="h-5 w-5 text-blue-600" />
                <span>Traçabilité complète et archivage sécurisé</span>
              </div>
            </div>
          </div>

          {/* Comptes de démonstration */}
          <div className="bg-white rounded-lg p-6 shadow-lg border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Comptes de démonstration</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {demoAccounts.map((account, index) => (
                <div
                  key={index}
                  className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                  onClick={() => fillDemo(account.email, account.password)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <Badge className={account.color}>{account.role}</Badge>
                  </div>
                  <p className="text-sm font-medium text-gray-900">{account.email}</p>
                  <p className="text-xs text-gray-600 mt-1">{account.description}</p>
                  <p className="text-xs text-gray-500 mt-1">Mot de passe: {account.password}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Section droite - Formulaire de connexion */}
        <div className="flex items-center justify-center">
          <Card className="w-full max-w-md shadow-xl border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader className="space-y-1 text-center">
              <CardTitle className="text-2xl font-bold">Connexion</CardTitle>
              <CardDescription>Connectez-vous à votre espace de gestion des courriers</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Adresse email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="votre.email@entreprise.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isLoading}
                    className="h-11"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Mot de passe</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Votre mot de passe"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={isLoading}
                    className="h-11"
                  />
                </div>

                {error && (
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                <Button
                  type="submit"
                  className="w-full h-11 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Connexion en cours...
                    </>
                  ) : (
                    "Se connecter"
                  )}
                </Button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-sm text-gray-600">
                  Cliquez sur un compte de démonstration ci-dessus pour vous connecter rapidement
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
