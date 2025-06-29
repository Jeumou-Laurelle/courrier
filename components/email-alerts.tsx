"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Mail, Bell, Plus, Edit, Trash2, Calendar } from "lucide-react"

interface AlertRule {
  id: string
  name: string
  description: string
  frequency: "immediate" | "daily" | "weekly" | "monthly"
  triggers: string[]
  recipients: string[]
  isActive: boolean
  lastSent: string
  template: string
}

interface EmailAlertsProps {
  userRoles: string[]
  availableUsers: Array<{ id: string; name: string; email: string }>
  onSaveConfig: (config: any) => void
}

export function EmailAlerts({ userRoles, availableUsers, onSaveConfig }: EmailAlertsProps) {
  const [selectedTab, setSelectedTab] = useState("config")
  const [alertRules, setAlertRules] = useState<AlertRule[]>([
    {
      id: "1",
      name: "Courriers urgents",
      description: "Notification immédiate pour les courriers marqués comme urgents",
      frequency: "immediate",
      triggers: ["urgent_document", "overdue_document"],
      recipients: ["admin@luvvix.com", "manager@luvvix.com"],
      isActive: true,
      lastSent: "2024-12-29 14:30",
      template: "urgent",
    },
    {
      id: "2",
      name: "Rapport quotidien",
      description: "Synthèse quotidienne de l'activité des courriers",
      frequency: "daily",
      triggers: ["daily_summary"],
      recipients: ["admin@luvvix.com"],
      isActive: true,
      lastSent: "2024-12-29 08:00",
      template: "daily_report",
    },
    {
      id: "3",
      name: "Alertes de retard",
      description: "Notification des documents en retard de traitement",
      frequency: "daily",
      triggers: ["overdue_document", "approaching_deadline"],
      recipients: ["manager@luvvix.com"],
      isActive: true,
      lastSent: "2024-12-29 09:00",
      template: "overdue",
    },
  ])

  const [newRule, setNewRule] = useState<Partial<AlertRule>>({
    name: "",
    description: "",
    frequency: "daily",
    triggers: [],
    recipients: [],
    isActive: true,
    template: "default",
  })

  const [showCreateDialog, setShowCreateDialog] = useState(false)

  const triggerOptions = [
    { id: "new_document", label: "Nouveau document", description: "Quand un nouveau document arrive" },
    { id: "urgent_document", label: "Document urgent", description: "Quand un document est marqué urgent" },
    { id: "overdue_document", label: "Document en retard", description: "Quand un document dépasse son échéance" },
    { id: "approaching_deadline", label: "Échéance proche", description: "24h avant l'échéance" },
    { id: "document_assigned", label: "Document assigné", description: "Quand un document vous est assigné" },
    { id: "document_completed", label: "Document terminé", description: "Quand un document est clôturé" },
    { id: "daily_summary", label: "Résumé quotidien", description: "Synthèse de l'activité du jour" },
    { id: "weekly_summary", label: "Résumé hebdomadaire", description: "Synthèse de l'activité de la semaine" },
    { id: "monthly_summary", label: "Résumé mensuel", description: "Synthèse de l'activité du mois" },
  ]

  const templateOptions = [
    { id: "default", name: "Modèle par défaut" },
    { id: "urgent", name: "Alerte urgente" },
    { id: "daily_report", name: "Rapport quotidien" },
    { id: "overdue", name: "Documents en retard" },
    { id: "summary", name: "Résumé d'activité" },
  ]

  const handleCreateRule = () => {
    if (!newRule.name || !newRule.triggers?.length || !newRule.recipients?.length) return

    const rule: AlertRule = {
      id: Date.now().toString(),
      name: newRule.name,
      description: newRule.description || "",
      frequency: newRule.frequency || "daily",
      triggers: newRule.triggers,
      recipients: newRule.recipients,
      isActive: newRule.isActive || true,
      lastSent: "Jamais",
      template: newRule.template || "default",
    }

    setAlertRules([...alertRules, rule])
    setNewRule({
      name: "",
      description: "",
      frequency: "daily",
      triggers: [],
      recipients: [],
      isActive: true,
      template: "default",
    })
    setShowCreateDialog(false)
  }

  const toggleRuleStatus = (ruleId: string) => {
    setAlertRules(alertRules.map((rule) => (rule.id === ruleId ? { ...rule, isActive: !rule.isActive } : rule)))
  }

  const deleteRule = (ruleId: string) => {
    setAlertRules(alertRules.filter((rule) => rule.id !== ruleId))
  }

  const getFrequencyColor = (frequency: string) => {
    switch (frequency) {
      case "immediate":
        return "bg-red-100 text-red-800"
      case "daily":
        return "bg-blue-100 text-blue-800"
      case "weekly":
        return "bg-green-100 text-green-800"
      case "monthly":
        return "bg-purple-100 text-purple-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getFrequencyLabel = (frequency: string) => {
    switch (frequency) {
      case "immediate":
        return "Immédiat"
      case "daily":
        return "Quotidien"
      case "weekly":
        return "Hebdomadaire"
      case "monthly":
        return "Mensuel"
      default:
        return frequency
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Alertes Email</h2>
          <p className="text-gray-600">Configuration des notifications automatiques par email</p>
        </div>
        <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Nouvelle règle
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Créer une nouvelle règle d'alerte</DialogTitle>
              <DialogDescription>Configurez une nouvelle règle de notification email</DialogDescription>
            </DialogHeader>

            <div className="space-y-6 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Nom de la règle *</Label>
                  <Input
                    value={newRule.name || ""}
                    onChange={(e) => setNewRule({ ...newRule, name: e.target.value })}
                    placeholder="Ex: Alertes urgentes"
                  />
                </div>
                <div>
                  <Label>Fréquence *</Label>
                  <Select
                    value={newRule.frequency}
                    onValueChange={(value: "immediate" | "daily" | "weekly" | "monthly") =>
                      setNewRule({ ...newRule, frequency: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="immediate">Immédiat</SelectItem>
                      <SelectItem value="daily">Quotidien</SelectItem>
                      <SelectItem value="weekly">Hebdomadaire</SelectItem>
                      <SelectItem value="monthly">Mensuel</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label>Description</Label>
                <Textarea
                  value={newRule.description || ""}
                  onChange={(e) => setNewRule({ ...newRule, description: e.target.value })}
                  placeholder="Description de la règle d'alerte..."
                />
              </div>

              <div>
                <Label>Déclencheurs *</Label>
                <div className="mt-2 space-y-2 max-h-48 overflow-y-auto">
                  {triggerOptions.map((trigger) => (
                    <div key={trigger.id} className="flex items-start space-x-2">
                      <Checkbox
                        id={trigger.id}
                        checked={newRule.triggers?.includes(trigger.id)}
                        onCheckedChange={(checked) => {
                          const triggers = newRule.triggers || []
                          if (checked) {
                            setNewRule({ ...newRule, triggers: [...triggers, trigger.id] })
                          } else {
                            setNewRule({ ...newRule, triggers: triggers.filter((t) => t !== trigger.id) })
                          }
                        }}
                      />
                      <div className="flex-1">
                        <Label htmlFor={trigger.id} className="text-sm font-medium">
                          {trigger.label}
                        </Label>
                        <p className="text-xs text-gray-600">{trigger.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Label>Destinataires *</Label>
                <div className="mt-2 space-y-2 max-h-32 overflow-y-auto">
                  {availableUsers.map((user) => (
                    <div key={user.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={user.id}
                        checked={newRule.recipients?.includes(user.email)}
                        onCheckedChange={(checked) => {
                          const recipients = newRule.recipients || []
                          if (checked) {
                            setNewRule({ ...newRule, recipients: [...recipients, user.email] })
                          } else {
                            setNewRule({ ...newRule, recipients: recipients.filter((r) => r !== user.email) })
                          }
                        }}
                      />
                      <Label htmlFor={user.id} className="text-sm">
                        {user.name} ({user.email})
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Label>Modèle d'email</Label>
                <Select value={newRule.template} onValueChange={(value) => setNewRule({ ...newRule, template: value })}>
                  <SelectTrigger className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {templateOptions.map((template) => (
                      <SelectItem key={template.id} value={template.id}>
                        {template.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="isActive"
                  checked={newRule.isActive}
                  onCheckedChange={(checked) => setNewRule({ ...newRule, isActive: checked as boolean })}
                />
                <Label htmlFor="isActive">Activer cette règle immédiatement</Label>
              </div>

              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                  Annuler
                </Button>
                <Button onClick={handleCreateRule}>Créer la règle</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="config">Configuration</TabsTrigger>
          <TabsTrigger value="templates">Modèles</TabsTrigger>
          <TabsTrigger value="history">Historique</TabsTrigger>
        </TabsList>

        <TabsContent value="config" className="space-y-6">
          <div className="space-y-4">
            {alertRules.length === 0 ? (
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardContent className="p-8 text-center">
                  <Bell className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Aucune règle d'alerte</h3>
                  <p className="text-gray-600">Créez votre première règle d'alerte pour recevoir des notifications</p>
                </CardContent>
              </Card>
            ) : (
              alertRules.map((rule) => (
                <Card key={rule.id} className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="font-semibold text-gray-900">{rule.name}</h3>
                          <Badge className={getFrequencyColor(rule.frequency)}>
                            {getFrequencyLabel(rule.frequency)}
                          </Badge>
                          <Badge variant={rule.isActive ? "default" : "secondary"}>
                            {rule.isActive ? "Actif" : "Inactif"}
                          </Badge>
                        </div>
                        <p className="text-gray-600 text-sm mb-3">{rule.description}</p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                          <div>
                            <span className="text-gray-500">Déclencheurs:</span>
                            <div className="mt-1 space-y-1">
                              {rule.triggers.map((trigger) => (
                                <Badge key={trigger} variant="outline" className="text-xs mr-1">
                                  {triggerOptions.find((t) => t.id === trigger)?.label}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <div>
                            <span className="text-gray-500">Destinataires:</span>
                            <div className="mt-1">
                              <span className="text-gray-700">{rule.recipients.length} destinataire(s)</span>
                            </div>
                          </div>
                          <div>
                            <span className="text-gray-500">Dernier envoi:</span>
                            <div className="mt-1">
                              <span className="text-gray-700">{rule.lastSent}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch checked={rule.isActive} onCheckedChange={() => toggleRuleStatus(rule.id)} />
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => deleteRule(rule.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </TabsContent>

        <TabsContent value="templates" className="space-y-6">
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Modèles d'email</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-gray-500">
                <Mail className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                <p>Gestion des modèles d'email à implémenter</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-6">
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Historique des envois</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-gray-500">
                <Calendar className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                <p>Historique des notifications envoyées à implémenter</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
