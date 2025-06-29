"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MessageSquare, AlertTriangle, Eye, EyeOff, Send, Clock } from "lucide-react"

interface Comment {
  id: string
  content: string
  author: string
  authorRole: string
  createdAt: string
  isInstruction: boolean
  isInternal: boolean
  priority: "low" | "medium" | "high"
  status: "pending" | "acknowledged" | "completed"
}

interface CommentsManagerProps {
  documentId: string
  comments: Comment[]
  onAddComment: (comment: Omit<Comment, "id" | "author" | "authorRole" | "createdAt">) => void
  canAddInstructions: boolean
}

export function CommentsManager({ documentId, comments, onAddComment, canAddInstructions }: CommentsManagerProps) {
  const [newComment, setNewComment] = useState("")
  const [isInstruction, setIsInstruction] = useState(false)
  const [isInternal, setIsInternal] = useState(true)
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium")
  const [showInternal, setShowInternal] = useState(true)

  const handleSubmit = () => {
    if (!newComment.trim()) return

    onAddComment({
      content: newComment,
      isInstruction,
      isInternal,
      priority,
      status: isInstruction ? "pending" : "acknowledged",
    })

    setNewComment("")
    setIsInstruction(false)
    setPriority("medium")
  }

  const filteredComments = comments.filter((comment) => showInternal || !comment.isInternal)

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

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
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
            <MessageSquare className="h-5 w-5 text-blue-600" />
            <span>Commentaires et Instructions</span>
          </CardTitle>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowInternal(!showInternal)}
              className="bg-transparent"
            >
              {showInternal ? <EyeOff className="mr-2 h-4 w-4" /> : <Eye className="mr-2 h-4 w-4" />}
              {showInternal ? "Masquer internes" : "Afficher internes"}
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Formulaire d'ajout */}
        <div className="space-y-4 p-4 bg-slate-50 rounded-lg">
          <Textarea
            placeholder="Ajouter un commentaire ou une instruction..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            className="min-h-[100px]"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="isInstruction"
                  checked={isInstruction}
                  onCheckedChange={setIsInstruction}
                  disabled={!canAddInstructions}
                />
                <Label htmlFor="isInstruction" className="text-sm">
                  Instruction de traitement
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="isInternal" checked={isInternal} onCheckedChange={setIsInternal} />
                <Label htmlFor="isInternal" className="text-sm">
                  Commentaire interne
                </Label>
              </div>
            </div>

            {isInstruction && (
              <div>
                <Label className="text-sm">Priorité</Label>
                <Select value={priority} onValueChange={(value: "low" | "medium" | "high") => setPriority(value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Basse</SelectItem>
                    <SelectItem value="medium">Moyenne</SelectItem>
                    <SelectItem value="high">Haute</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}

            <div className="flex items-end">
              <Button onClick={handleSubmit} disabled={!newComment.trim()} className="w-full">
                <Send className="mr-2 h-4 w-4" />
                {isInstruction ? "Ajouter instruction" : "Ajouter commentaire"}
              </Button>
            </div>
          </div>
        </div>

        {/* Liste des commentaires */}
        <div className="space-y-4">
          {filteredComments.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <MessageSquare className="h-12 w-12 mx-auto mb-2 text-gray-300" />
              <p>Aucun commentaire pour le moment</p>
            </div>
          ) : (
            filteredComments.map((comment) => (
              <div
                key={comment.id}
                className={`p-4 rounded-lg border ${
                  comment.isInstruction
                    ? "border-orange-200 bg-orange-50"
                    : comment.isInternal
                      ? "border-blue-200 bg-blue-50"
                      : "border-gray-200 bg-white"
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback>
                        {comment.author
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-sm">{comment.author}</p>
                      <p className="text-xs text-gray-600">{comment.authorRole}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {comment.isInstruction && (
                      <>
                        <Badge className={getPriorityColor(comment.priority)}>{comment.priority}</Badge>
                        <Badge className={getStatusColor(comment.status)}>{comment.status}</Badge>
                        <AlertTriangle className="h-4 w-4 text-orange-600" />
                      </>
                    )}
                    {comment.isInternal && <Badge variant="outline">Interne</Badge>}
                    <span className="text-xs text-gray-500">{comment.createdAt}</span>
                  </div>
                </div>

                <p className="text-gray-800 whitespace-pre-wrap">{comment.content}</p>

                {comment.isInstruction && comment.status === "pending" && (
                  <div className="mt-3 flex space-x-2">
                    <Button size="sm" variant="outline">
                      <Clock className="mr-2 h-4 w-4" />
                      Marquer comme lu
                    </Button>
                    <Button size="sm" variant="outline">
                      Marquer comme terminé
                    </Button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}
