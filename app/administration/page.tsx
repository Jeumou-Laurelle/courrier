"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Switch } from "@/components/ui/switch"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Settings,
  Users,
  Shield,
  Database,
  Server,
  Lock,
  Edit,
  Trash2,
  Eye,
  UserPlus,
  Activity,
  Download,
  Upload,
  RefreshCw,
  HardDrive,
  Wifi,
} from "lucide-react"
import { MailingListManager } from "@/components/mailing-lists"

export default function Administration() {
  const [selectedTab, setSelectedTab] = useState("users")
  const [showPasswords, setShowPasswords] = useState(false)

  const users = [
    {
      id: 1,
      name: "Pierre Durand",
      email: "pierre.durand@luvvix.com",
      role: "Administrateur",
      department: "Direction",
      status: "Actif",
      lastLogin: "2024-12-29 09:30",
      permissions: ["Lecture", "Écriture", "Administration", "Signature"],
      avatar: "PD",
    },
    {
      id: 2,
      name: "Sophie Leroy",
      email: "sophie.leroy@luvvix.com",
      role: "Gestionnaire",
      department: "Courrier",
      status: "Actif",
      lastLogin: "2024-12-29 08:45",
      permissions: ["Lecture", "Écriture", "Validation"],
      avatar: "SL",
    },
    {
      id: 3,
      name: "Jean Martin",
      email: "jean.martin@luvvix.com",
      role: "Utilisateur",
      department: "Comptabilité",
      status: "Inactif",
      lastLogin: "2024-12-27 16:20",
      permissions: ["Lecture"],
      avatar: "JM",
    },
  ]

  const systemSettings = {
    general: {
      companyName: "LuvviX Corporation",
      timezone: "Europe/Paris",
      language: "Français",
      dateFormat: "DD/MM/YYYY",
      autoArchive: true,
      retentionPeriod: "7 ans",
    },
    email: {
      smtpServer: "smtp.luvvix.com",
      smtpPort: "587",
      encryption: "TLS",
      username: "noreply@luvvix.com",
      notifications: true,
      dailyReports: true,
    },
    security: {
      passwordPolicy: "Fort",
      sessionTimeout: "8 heures",
      twoFactorAuth: true,
      ipRestriction: false,
      auditLog: true,
      encryption: "AES-256",
    },
    backup: {
      autoBackup: true,
      frequency: "Quotidien",
      retention: "30 jours",
      location: "Serveur distant",
      lastBackup: "2024-12-29 02:00",
      nextBackup: "2024-12-30 02:00",
    },
  }

  const systemStatus = {
    server: {
      status: "En ligne",
      uptime: "99.9%",
      cpu: 45,
      memory: 62,
      disk: 78,
    },
    database: {
      status: "En ligne",
      connections: 12,
      size: "2.4 GB",
      lastOptimization: "2024-12-28",
    },
    network: {
      status: "En ligne",
      latency: "12ms",
      bandwidth: "1 Gbps",
      traffic: "moderate",
    },
  }

  const auditLogs = [
    {
      id: 1,
      timestamp: "2024-12-29 14:32:15",
      user: "Sophie Leroy",
      action: "Création document",
      resource: "CE-2024-001234",
      ip: "192.168.1.45",
      status: "Succès",
    },
    {
      id: 2,
      timestamp: "2024-12-29 14:30:22",
      user: "Pierre Durand",
      action: "Modification utilisateur",
      resource: "jean.martin@luvvix.com",
      ip: "192.168.1.10",
      status: "Succès",
    },
    {
      id: 3,
      timestamp: "2024-12-29 14:28:45",
      user: "Système",
      action: "Sauvegarde automatique",
      resource: "Base de données",
      ip: "127.0.0.1",
      status: "Succès",
    },
  ]

  const getRoleColor = (role: string) => {
    switch (role) {
      case "Administrateur":
        return "bg-red-100 text-red-800 border-red-200"
      case "Gestionnaire":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "Utilisateur":
        return "bg-green-100 text-green-800 border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Actif":
        return "bg-green-100 text-green-800 border-green-200"
      case "Inactif":
        return "bg-gray-100 text-gray-800 border-gray-200"
      case "Suspendu":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Administration</h1>
              <p className="text-slate-600">Gestion du système et des utilisateurs</p>
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Exporter logs
              </Button>
              <Button variant="outline">
                <RefreshCw className="mr-2 h-4 w-4" />
                Actualiser
              </Button>
            </div>
          </div>
        </div>

        {/* System Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Serveur</CardTitle>
              <Server className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">{systemStatus.server.status}</div>
              <p className="text-xs text-slate-600 mt-1">Uptime: {systemStatus.server.uptime}</p>
              <div className="mt-3 space-y-1">
                <div className="flex justify-between text-xs">
                  <span>CPU</span>
                  <span>{systemStatus.server.cpu}%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-1">
                  <div className="bg-blue-600 h-1 rounded-full" style={{ width: `${systemStatus.server.cpu}%` }}></div>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Base de données</CardTitle>
              <Database className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">{systemStatus.database.status}</div>
              <p className="text-xs text-slate-600 mt-1">{systemStatus.database.connections} connexions actives</p>
              <p className="text-xs text-slate-600">Taille: {systemStatus.database.size}</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Réseau</CardTitle>
              <Wifi className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">{systemStatus.network.status}</div>
              <p className="text-xs text-slate-600 mt-1">Latence: {systemStatus.network.latency}</p>
              <p className="text-xs text-slate-600">Bande passante: {systemStatus.network.bandwidth}</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="bg-slate-100 p-1">
            <TabsTrigger value="users" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
              <Users className="mr-2 h-4 w-4" />
              Utilisateurs
            </TabsTrigger>
            <TabsTrigger value="settings" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
              <Settings className="mr-2 h-4 w-4" />
              Paramètres
            </TabsTrigger>
            <TabsTrigger value="security" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
              <Shield className="mr-2 h-4 w-4" />
              Sécurité
            </TabsTrigger>
            <TabsTrigger value="system" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
              <Server className="mr-2 h-4 w-4" />
              Système
            </TabsTrigger>
            <TabsTrigger value="audit" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
              <Activity className="mr-2 h-4 w-4" />
              Audit
            </TabsTrigger>
          </TabsList>

          <TabsContent value="users">
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Gestion des utilisateurs</CardTitle>
                    <CardDescription>Administration des comptes et des permissions</CardDescription>
                  </div>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button>
                        <UserPlus className="mr-2 h-4 w-4" />
                        Nouvel utilisateur
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>Créer un nouvel utilisateur</DialogTitle>
                        <DialogDescription>Ajouter un utilisateur au système</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-6 py-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label>Nom complet</Label>
                            <Input placeholder="Nom et prénom" />
                          </div>
                          <div>
                            <Label>Email</Label>
                            <Input type="email" placeholder="email@luvvix.com" />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label>Rôle</Label>
                            <Select>
                              <SelectTrigger>
                                <SelectValue placeholder="Sélectionner un rôle" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="utilisateur">Utilisateur</SelectItem>
                                <SelectItem value="gestionnaire">Gestionnaire</SelectItem>
                                <SelectItem value="administrateur">Administrateur</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label>Département</Label>
                            <Select>
                              <SelectTrigger>
                                <SelectValue placeholder="Sélectionner un département" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="direction">Direction</SelectItem>
                                <SelectItem value="courrier">Courrier</SelectItem>
                                <SelectItem value="comptabilite">Comptabilité</SelectItem>
                                <SelectItem value="rh">Ressources Humaines</SelectItem>
                                <SelectItem value="juridique">Juridique</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        <div>
                          <Label>Permissions</Label>
                          <div className="grid grid-cols-2 gap-4 mt-2">
                            <div className="space-y-2">
                              <div className="flex items-center space-x-2">
                                <Checkbox id="read" />
                                <Label htmlFor="read">Lecture</Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Checkbox id="write" />
                                <Label htmlFor="write">Écriture</Label>
                              </div>
                            </div>
                            <div className="space-y-2">
                              <div className="flex items-center space-x-2">
                                <Checkbox id="validate" />
                                <Label htmlFor="validate">Validation</Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Checkbox id="admin" />
                                <Label htmlFor="admin">Administration</Label>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex justify-end space-x-2">
                          <Button variant="outline">Annuler</Button>
                          <Button>Créer l'utilisateur</Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Utilisateur</TableHead>
                      <TableHead>Rôle</TableHead>
                      <TableHead>Département</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead>Dernière connexion</TableHead>
                      <TableHead>Permissions</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {users.map((user) => (
                      <TableRow key={user.id} className="hover:bg-slate-50">
                        <TableCell>
                          <div className="flex items-center space-x-3">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback>{user.avatar}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium">{user.name}</p>
                              <p className="text-sm text-slate-600">{user.email}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className={getRoleColor(user.role)}>
                            {user.role}
                          </Badge>
                        </TableCell>
                        <TableCell>{user.department}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className={getStatusColor(user.status)}>
                            {user.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{user.lastLogin}</TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            {user.permissions.slice(0, 2).map((perm, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                {perm}
                              </Badge>
                            ))}
                            {user.permissions.length > 2 && (
                              <Badge variant="secondary" className="text-xs">
                                +{user.permissions.length - 2}
                              </Badge>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-1">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Lock className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
            {/* Nouvelle section après le tableau des utilisateurs */}
            <div className="mt-8">
              <MailingListManager />
            </div>
          </TabsContent>

          <TabsContent value="settings">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Paramètres généraux</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Nom de l'entreprise</Label>
                    <Input defaultValue={systemSettings.general.companyName} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Fuseau horaire</Label>
                      <Select defaultValue={systemSettings.general.timezone}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Europe/Paris">Europe/Paris</SelectItem>
                          <SelectItem value="Europe/London">Europe/London</SelectItem>
                          <SelectItem value="America/New_York">America/New_York</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Langue</Label>
                      <Select defaultValue={systemSettings.general.language}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Français">Français</SelectItem>
                          <SelectItem value="English">English</SelectItem>
                          <SelectItem value="Español">Español</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>Archivage automatique</Label>
                    <Switch defaultChecked={systemSettings.general.autoArchive} />
                  </div>
                  <div>
                    <Label>Période de rétention par défaut</Label>
                    <Select defaultValue={systemSettings.general.retentionPeriod}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="3 ans">3 ans</SelectItem>
                        <SelectItem value="5 ans">5 ans</SelectItem>
                        <SelectItem value="7 ans">7 ans</SelectItem>
                        <SelectItem value="10 ans">10 ans</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Configuration email</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Serveur SMTP</Label>
                      <Input defaultValue={systemSettings.email.smtpServer} />
                    </div>
                    <div>
                      <Label>Port</Label>
                      <Input defaultValue={systemSettings.email.smtpPort} />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Chiffrement</Label>
                      <Select defaultValue={systemSettings.email.encryption}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="TLS">TLS</SelectItem>
                          <SelectItem value="SSL">SSL</SelectItem>
                          <SelectItem value="None">Aucun</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Nom d'utilisateur</Label>
                      <Input defaultValue={systemSettings.email.username} />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>Notifications par email</Label>
                    <Switch defaultChecked={systemSettings.email.notifications} />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>Rapports quotidiens</Label>
                    <Switch defaultChecked={systemSettings.email.dailyReports} />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="security">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Politique de sécurité</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Politique de mot de passe</Label>
                    <Select defaultValue={systemSettings.security.passwordPolicy}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Faible">Faible</SelectItem>
                        <SelectItem value="Moyen">Moyen</SelectItem>
                        <SelectItem value="Fort">Fort</SelectItem>
                        <SelectItem value="Très fort">Très fort</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Timeout de session</Label>
                    <Select defaultValue={systemSettings.security.sessionTimeout}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1 heure">1 heure</SelectItem>
                        <SelectItem value="4 heures">4 heures</SelectItem>
                        <SelectItem value="8 heures">8 heures</SelectItem>
                        <SelectItem value="24 heures">24 heures</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>Authentification à deux facteurs</Label>
                    <Switch defaultChecked={systemSettings.security.twoFactorAuth} />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>Restriction par IP</Label>
                    <Switch defaultChecked={systemSettings.security.ipRestriction} />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>Journal d'audit</Label>
                    <Switch defaultChecked={systemSettings.security.auditLog} />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Chiffrement et sauvegarde</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Algorithme de chiffrement</Label>
                    <Select defaultValue={systemSettings.security.encryption}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="AES-128">AES-128</SelectItem>
                        <SelectItem value="AES-256">AES-256</SelectItem>
                        <SelectItem value="RSA-2048">RSA-2048</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>Sauvegarde automatique</Label>
                    <Switch defaultChecked={systemSettings.backup.autoBackup} />
                  </div>
                  <div>
                    <Label>Fréquence de sauvegarde</Label>
                    <Select defaultValue={systemSettings.backup.frequency}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Horaire">Horaire</SelectItem>
                        <SelectItem value="Quotidien">Quotidien</SelectItem>
                        <SelectItem value="Hebdomadaire">Hebdomadaire</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-600">Dernière sauvegarde:</span>
                      <span>{systemSettings.backup.lastBackup}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Prochaine sauvegarde:</span>
                      <span>{systemSettings.backup.nextBackup}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="system">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Performances système</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Utilisation CPU</span>
                      <span>{systemStatus.server.cpu}%</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${systemStatus.server.cpu}%` }}
                      ></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Utilisation mémoire</span>
                      <span>{systemStatus.server.memory}%</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div
                        className="bg-green-600 h-2 rounded-full"
                        style={{ width: `${systemStatus.server.memory}%` }}
                      ></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Utilisation disque</span>
                      <span>{systemStatus.server.disk}%</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div
                        className="bg-purple-600 h-2 rounded-full"
                        style={{ width: `${systemStatus.server.disk}%` }}
                      ></div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Actions système</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Redémarrer le service
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Database className="mr-2 h-4 w-4" />
                    Optimiser la base de données
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <HardDrive className="mr-2 h-4 w-4" />
                    Nettoyer les fichiers temporaires
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Upload className="mr-2 h-4 w-4" />
                    Sauvegarder maintenant
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="audit">
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Journal d'audit</CardTitle>
                    <CardDescription>Historique des actions système et utilisateur</CardDescription>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Download className="mr-2 h-4 w-4" />
                      Exporter
                    </Button>
                    <Button variant="outline" size="sm">
                      <RefreshCw className="mr-2 h-4 w-4" />
                      Actualiser
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Horodatage</TableHead>
                      <TableHead>Utilisateur</TableHead>
                      <TableHead>Action</TableHead>
                      <TableHead>Ressource</TableHead>
                      <TableHead>Adresse IP</TableHead>
                      <TableHead>Statut</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {auditLogs.map((log) => (
                      <TableRow key={log.id} className="hover:bg-slate-50">
                        <TableCell className="font-mono text-sm">{log.timestamp}</TableCell>
                        <TableCell>{log.user}</TableCell>
                        <TableCell>{log.action}</TableCell>
                        <TableCell className="font-mono text-sm">{log.resource}</TableCell>
                        <TableCell className="font-mono text-sm">{log.ip}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="bg-green-100 text-green-800 border-green-200">
                            {log.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
