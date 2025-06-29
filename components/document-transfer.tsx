"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Share2, Send, Info, Wrench, Users, Clock, CheckCircle } from "lucide-react"

interface User {
  id: string
  name: string
  email: string
  department: string
  role: string
}

interface TransferHistory {
  id: string
  fromUser: string
  toUser: string
  transferType: "information" | "treatment"
  comment: string
  transferredAt: string
  status: "pending" | "acknowledged" | "completed"
}

interface DocumentTransferProps {
  documentId: string
  currentUser: User
  availableUsers: User[]
  transferHistory: TransferHistory[]
  onTransfer: (transfer: {
    toUserId: string
    transferType: "information" | "treatment"
    comment: string
    sendNotification: boolean
    setDeadline: boolean
    deadline?: string
  }) => void
}

export function DocumentTransfer({
  documentId,
  currentUser,
  availableUsers,
  transferHistory,
  onTransfer,
}: DocumentTransferProps) {
  const [selectedUser, setSelectedUser] = useState("")
  const [transferType, setTransferType] = useState<"information" | "treatment">("information")
  const [comment, setComment] = useState("")
  const [sendNotification, setSendNotification] = useState(true)
  const [setDeadlineFlag, setSetDeadlineFlag] = useState(false)
  const [deadline, setDeadlineValue] = useState("")
  const [showDialog, setShowDialog] = useState(false)

  const handleTransfer = () => {
    if (!selectedUser || !comment.trim()) return

    onTransfer({
      toUserId: selectedUser,
      transferType,
      comment,
      sendNotification,
      setDeadline: setDeadlineFlag,
      deadline: setDeadlineFlag ? deadline : undefined,
    })

    // Reset form
    setSelectedUser("")
    setComment("")
    setDeadlineValue("")
    setSetDeadlineFlag(false)
    setShowDialog(false)
  }

  const getTransferTypeIcon = (type: string) => {
    return type === "information" ? <Info className="h-4 w-4" /> : <Wrench className="h-4 w-4" />
  }

  const getTransferTypeColor = (type: string) => {
    return type === "information" ? "bg-blue-100 text-blue-800" : "bg-green-100 text-green-800"
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-amber-100 text-amber-800"
      case "acknowledged":
        return "bg-blue-100 text-blue-800"
      case "completed":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <Share2 className="h-5 w-5 text-blue-600" />
            <span>Transfert et Distribution</span>
          </CardTitle>
          <Dialog open={showDialog} onOpenChange={setShowDialog}>
            <DialogTrigger asChild>
              <Button>
                <Send className="mr-2 h-4 w-4" />
                Transférer
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Transférer le document</DialogTitle>
                <DialogDescription>
                  Transférez ce document à un autre utilisateur pour information ou traitement
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Destinataire *</Label>
                    <Select value={selectedUser} onValueChange={setSelectedUser}>
                      <SelectTrigger className="mt-2">
                        <SelectValue placeholder="Sélectionner un utilisateur" />
                      </SelectTrigger>
                      <SelectContent>
                        {availableUsers
                          .filter((user) => user.id !== currentUser.id)
                          .map((user) => (
                            <SelectItem key={user.id} value={user.id}>
                              <div className="flex items-center space-x-2">
                                <Avatar className="h-6 w-6">
                                  <AvatarFallback className="text-xs">
                                    {user.name
                                      .split(" ")
                                      .map((n) => n[0])
                                      .join("")}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <p className="font-medium">{user.name}</p>
                                  <p className="text-xs text-gray-600">
                                    {user.role} - {user.department}
                                  </p>
                                </div>
                              </div>
                            </SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Type de transfert *</Label>
                    <Select
                      value={transferType}
                      onValueChange={(value: "information" | "treatment") => setTransferType(value)}
                    >
                      <SelectTrigger className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="information">
                          <div className="flex items-center space-x-2">
                            <Info className="h-4 w-4 text-blue-600" />
                            <span>Pour information</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="treatment">
                          <div className="flex items-center space-x-2">
                            <Wrench className="h-4 w-4 text-green-600" />
                            <span>Pour traitement</span>
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label>Message d'accompagnement *</Label>
                  <Textarea
                    className="mt-2"
                    placeholder="Expliquez le motif du transfert et les actions attendues..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    rows={4}
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="notification" checked={sendNotification} onCheckedChange={setSendNotification} />
                    <Label htmlFor="notification">Envoyer une notification email</Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox id="deadline" checked={setDeadlineFlag} onCheckedChange={setSetDeadlineFlag} />
                    <Label htmlFor="deadline">Définir une échéance</Label>
                  </div>

                  {setDeadlineFlag && (
                    <div className="ml-6">
                      <Label>Date d'échéance</Label>
                      <input
                        type="datetime-local"
                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
                        value={deadline}
                        onChange={(e) => setDeadlineValue(e.target.value)}
                      />
                    </div>
                  )}
                </div>

                <div className="flex justify-end space-x-3">
                  <Button variant="outline" onClick={() => setShowDialog(false)}>
                    Annuler
                  </Button>
                  <Button onClick={handleTransfer} disabled={!selectedUser || !comment.trim()}>
                    <Send className="mr-2 h-4 w-4" />
                    Transférer
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>

      <CardContent>
        {/* Historique des transferts */}
        <div className="space-y-4">
          <h3 className="font-semibold text-gray-900">Historique des transferts</h3>

          {transferHistory.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Users className="h-12 w-12 mx-auto mb-2 text-gray-300" />
              <p>Aucun transfert pour ce document</p>
            </div>
          ) : (
            <div className="space-y-3">
              {transferHistory.map((transfer) => (
                <div key={transfer.id} className="p-4 border border-gray-200 rounded-lg bg-white">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center space-x-2">
                        {getTransferTypeIcon(transfer.transferType)}
                        <span className="font-medium">{transfer.fromUser}</span>
                        <span className="text-gray-500">→</span>
                        <span className="font-medium">{transfer.toUser}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge className={getTransferTypeColor(transfer.transferType)}>
                        {transfer.transferType === "information" ? "Information" : "Traitement"}
                      </Badge>
                      <Badge className={getStatusColor(transfer.status)}>
                        {transfer.status === "pending"
                          ? "En attente"
                          : transfer.status === "acknowledged"
                            ? "Accusé réception"
                            : "Terminé"}
                      </Badge>
                      <span className="text-xs text-gray-500">{transfer.transferredAt}</span>
                    </div>
                  </div>

                  <p className="text-gray-700 text-sm">{transfer.comment}</p>

                  {transfer.status === "pending" && (
                    <div className="mt-3 flex items-center space-x-2 text-amber-600">
                      <Clock className="h-4 w-4" />
                      <span className="text-sm">En attente d'accusé de réception</span>
                    </div>
                  )}

                  {transfer.status === "completed" && (
                    <div className="mt-3 flex items-center space-x-2 text-green-600">
                      <CheckCircle className="h-4 w-4" />
                      <span className="text-sm">Traitement terminé</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
