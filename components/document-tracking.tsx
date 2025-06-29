"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  TimerIcon as Timeline,
  Activity,
  Eye,
  Download,
  Edit,
  Send,
  Archive,
  Printer,
  Clock,
  User,
  MapPin,
} from "lucide-react"

interface TrackingEvent {
  id: string
  action: string
  user: string
  userRole: string
  timestamp: string
  details: string
  ipAddress?: string
  location?: string
  duration?: number
  status: "success" | "warning" | "error"
}

interface AccessLog {
  id: string
  user: string
  action: "view" | "download" | "edit" | "print"
  timestamp: string
  ipAddress: string
  userAgent: string
  duration: number
}

interface DocumentTrackingProps {
  documentId: string
  trackingEvents: TrackingEvent[]
  accessLogs: AccessLog[]
  printLogs: Array<{
    id: string
    user: string
    printer: string
    pages: number
    timestamp: string
  }>
}

export function DocumentTracking({ documentId, trackingEvents, accessLogs, printLogs }: DocumentTrackingProps) {
  const [selectedTab, setSelectedTab] = useState("timeline")

  const getActionIcon = (action: string) => {
    switch (action.toLowerCase()) {
      case "created":
      case "création":
        return <Edit className="h-4 w-4 text-green-600" />
      case "viewed":
      case "consultation":
        return <Eye className="h-4 w-4 text-blue-600" />
      case "downloaded":
      case "téléchargement":
        return <Download className="h-4 w-4 text-purple-600" />
      case "transferred":
      case "transfert":
        return <Send className="h-4 w-4 text-orange-600" />
      case "archived":
      case "archivage":
        return <Archive className="h-4 w-4 text-gray-600" />
      case "printed":
      case "impression":
        return <Printer className="h-4 w-4 text-indigo-600" />
      case "modified":
      case "modification":
        return <Edit className="h-4 w-4 text-yellow-600" />
      default:
        return <Activity className="h-4 w-4 text-gray-600" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "success":
        return "text-green-600"
      case "warning":
        return "text-amber-600"
      case "error":
        return "text-red-600"
      default:
        return "text-gray-600"
    }
  }

  const getAccessActionColor = (action: string) => {
    switch (action) {
      case "view":
        return "bg-blue-100 text-blue-800"
      case "download":
        return "bg-purple-100 text-purple-800"
      case "edit":
        return "bg-yellow-100 text-yellow-800"
      case "print":
        return "bg-indigo-100 text-indigo-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Activity className="h-5 w-5 text-blue-600" />
          <span>Traçabilité et Suivi</span>
        </CardTitle>
      </CardHeader>

      <CardContent>
        <Tabs value={selectedTab} onValueChange={setSelectedTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="timeline">Chronologie</TabsTrigger>
            <TabsTrigger value="access">Accès</TabsTrigger>
            <TabsTrigger value="prints">Impressions</TabsTrigger>
            <TabsTrigger value="analytics">Analytiques</TabsTrigger>
          </TabsList>

          <TabsContent value="timeline" className="space-y-4">
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-900">Historique complet des actions</h3>

              {trackingEvents.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <Timeline className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                  <p>Aucun événement enregistré</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {trackingEvents.map((event, index) => (
                    <div key={event.id} className="flex items-start space-x-4">
                      {/* Timeline line */}
                      <div className="flex flex-col items-center">
                        <div className={`p-2 rounded-full bg-white border-2 ${getStatusColor(event.status)}`}>
                          {getActionIcon(event.action)}
                        </div>
                        {index < trackingEvents.length - 1 && <div className="w-0.5 h-8 bg-gray-200 mt-2" />}
                      </div>

                      {/* Event content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <span className="font-medium text-gray-900">{event.action}</span>
                            <Badge variant="outline" className="text-xs">
                              {event.status}
                            </Badge>
                          </div>
                          <span className="text-sm text-gray-500">{event.timestamp}</span>
                        </div>

                        <p className="text-gray-700 text-sm mb-2">{event.details}</p>

                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <div className="flex items-center space-x-1">
                            <User className="h-3 w-3" />
                            <span>
                              {event.user} ({event.userRole})
                            </span>
                          </div>
                          {event.ipAddress && (
                            <div className="flex items-center space-x-1">
                              <MapPin className="h-3 w-3" />
                              <span>{event.ipAddress}</span>
                            </div>
                          )}
                          {event.duration && (
                            <div className="flex items-center space-x-1">
                              <Clock className="h-3 w-3" />
                              <span>{event.duration}s</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="access" className="space-y-4">
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-900">Journal des accès</h3>

              {accessLogs.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <Eye className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                  <p>Aucun accès enregistré</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {accessLogs.map((log) => (
                    <div key={log.id} className="p-4 border border-gray-200 rounded-lg bg-white">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-3">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback className="text-xs">
                              {log.user
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-sm">{log.user}</p>
                            <p className="text-xs text-gray-600">{log.timestamp}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={getAccessActionColor(log.action)}>
                            {log.action === "view"
                              ? "Consultation"
                              : log.action === "download"
                                ? "Téléchargement"
                                : log.action === "edit"
                                  ? "Modification"
                                  : "Impression"}
                          </Badge>
                          <span className="text-xs text-gray-500">{log.duration}s</span>
                        </div>
                      </div>

                      <div className="text-xs text-gray-500 space-y-1">
                        <div>IP: {log.ipAddress}</div>
                        <div className="truncate">User-Agent: {log.userAgent}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="prints" className="space-y-4">
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-900">Historique des impressions</h3>

              {printLogs.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <Printer className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                  <p>Aucune impression enregistrée</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {printLogs.map((log) => (
                    <div key={log.id} className="p-4 border border-gray-200 rounded-lg bg-white">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <Printer className="h-8 w-8 text-indigo-600" />
                          <div>
                            <p className="font-medium text-sm">{log.user}</p>
                            <p className="text-xs text-gray-600">{log.timestamp}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-sm">{log.printer}</p>
                          <p className="text-xs text-gray-600">{log.pages} page(s)</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Total consultations</p>
                      <p className="text-2xl font-bold">{accessLogs.filter((log) => log.action === "view").length}</p>
                    </div>
                    <Eye className="h-8 w-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Téléchargements</p>
                      <p className="text-2xl font-bold">
                        {accessLogs.filter((log) => log.action === "download").length}
                      </p>
                    </div>
                    <Download className="h-8 w-8 text-purple-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Impressions</p>
                      <p className="text-2xl font-bold">{printLogs.length}</p>
                    </div>
                    <Printer className="h-8 w-8 text-indigo-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Utilisateurs les plus actifs</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {Object.entries(
                    accessLogs.reduce(
                      (acc, log) => {
                        acc[log.user] = (acc[log.user] || 0) + 1
                        return acc
                      },
                      {} as Record<string, number>,
                    ),
                  )
                    .sort(([, a], [, b]) => b - a)
                    .slice(0, 5)
                    .map(([user, count]) => (
                      <div key={user} className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Avatar className="h-6 w-6">
                            <AvatarFallback className="text-xs">
                              {user
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-sm">{user}</span>
                        </div>
                        <Badge variant="outline">{count} accès</Badge>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
