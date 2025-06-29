"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/components/auth-provider"
import { Mail, Lock, User, AlertCircle, Eye, EyeOff, Shield, Users } from "lucide-react"

export default function LoginPage() {
  const [credentials, setCredentials] = useState({ username: "", password: "" })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const { login } = useAuth()
  const router = useRouter()

  // Comptes de démonstration
  const demoAccounts = [
    { username: "admin", password: "admin123", role: "Administrateur", description: "Accès complet au système" },
    {
      username: "manager",
      password: "manager123",
      role: "Gestionnaire",
      description: "Gestion des courriers et validation",
    },
    {
      username: "user",
      password: "user123",
      role: "Utilisateur",
      description: "Consultation et création de courriers",
    },
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      // Simulation de l'authentification
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const success = await login(credentials.username, credentials.password)
      if (success) {
        router.push("/")
      } else {
        setError("Identifiants incorrects. Veuillez vérifier votre nom d'utilisateur et mot de passe.")
      }
    } catch (err) {
      setError("Une erreur est survenue lors de la connexion. Veuillez réessayer.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleDemoLogin = (account: (typeof demoAccounts)[0]) => {
    setCredentials({ username: account.username, password: account.password })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
      {/* Arrière-plan décoratif */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-400/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Section gauche - Branding */}
        <div className="text-center lg:text-left space-y-8">
          <div className="space-y-4">
            <div className="flex items-center justify-center lg:justify-start space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-xl flex items-center justify-center">
                <Mail className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-white">LuvviX Courrier</h1>
            </div>
            <p className="text-xl text-blue-100">Système de gestion électronique de correspondance</p>
            <p className="text-blue-200 max-w-md">
              Gérez vos courriers entrants et sortants, numérisez vos documents et automatisez vos workflows de
              validation avec notre solution complète.
            </p>
          </div>

          {/* Fonctionnalités */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
              <Mail className="h-8 w-8 text-blue-300 mx-auto mb-2" />
              <h3 className="font-semibold text-white mb-1">Courriers</h3>
              <p className="text-sm text-blue-200">Gestion complète</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
              <Shield className="h-8 w-8 text-green-300 mx-auto mb-2" />
              <h3 className="font-semibold text-white mb-1">Sécurité</h3>
              <p className="text-sm text-blue-200">Données protégées</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
              <Users className="h-8 w-8 text-purple-300 mx-auto mb-2" />
              <h3 className="font-semibold text-white mb-1">Collaboration</h3>
              <p className="text-sm text-blue-200">Travail d'équipe</p>
            </div>
          </div>
        </div>

        {/* Section droite - Formulaire de connexion */}
        <div className="w-full max-w-md mx-auto">
          <Card className="border-0 shadow-2xl bg-white/95 backdrop-blur-sm">
            <CardHeader className="text-center space-y-2">
              <CardTitle className="text-2xl font-bold text-slate-900">Connexion</CardTitle>
              <CardDescription className="text-slate-600">Accédez à votre espace de travail sécurisé</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {error && (
                <Alert className="border-red-200 bg-red-50">
                  <AlertCircle className="h-4 w-4 text-red-600" />
                  <AlertDescription className="text-red-800">{error}</AlertDescription>
                </Alert>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="username" className="text-sm font-medium text-slate-700">
                    Nom d'utilisateur
                  </Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input
                      id="username"
                      type="text"
                      placeholder="Votre nom d'utilisateur"
                      value={credentials.username}
                      onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                      className="pl-10 bg-slate-50 border-slate-200 focus:bg-white"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-sm font-medium text-slate-700">
                    Mot de passe
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Votre mot de passe"
                      value={credentials.password}
                      onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                      className="pl-10 pr-10 bg-slate-50 border-slate-200 focus:bg-white"
                      required
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4 text-slate-400" />
                      ) : (
                        <Eye className="h-4 w-4 text-slate-400" />
                      )}
                    </Button>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <div className="mr-2 h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Connexion...
                    </>
                  ) : (
                    <>
                      <Lock className="mr-2 h-4 w-4" />
                      Se connecter
                    </>
                  )}
                </Button>
              </form>

              {/* Comptes de démonstration */}
              <div className="space-y-4">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-200"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-slate-500">Comptes de démonstration</span>
                  </div>
                </div>

                <div className="space-y-2">
                  {demoAccounts.map((account, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                      onClick={() => handleDemoLogin(account)}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-slate-400 to-slate-600 rounded-full flex items-center justify-center">
                          <span className="text-xs font-bold text-white">
                            {account.username.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-slate-900">{account.username}</p>
                          <p className="text-xs text-slate-600">{account.description}</p>
                        </div>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {account.role}
                      </Badge>
                    </div>
                  ))}
                </div>

                <p className="text-xs text-slate-500 text-center">
                  Cliquez sur un compte pour remplir automatiquement les champs
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Informations de sécurité */}
          <div className="mt-6 text-center">
            <p className="text-sm text-blue-200">
              <Shield className="inline h-4 w-4 mr-1" />
              Connexion sécurisée SSL/TLS
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
