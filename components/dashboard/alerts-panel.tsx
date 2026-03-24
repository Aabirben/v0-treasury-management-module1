"use client"

import { Card, CardContent, CardHeader, CardTitle, CardAction } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, AlertCircle, Info, X, ChevronRight, Bell } from "lucide-react"
import { cn } from "@/lib/utils"

interface Alert {
  id: string
  type: "critical" | "warning" | "info"
  title: string
  description: string
  time: string
  isNew: boolean
}

const alerts: Alert[] = [
  {
    id: "1",
    type: "critical",
    title: "Seuil minimum atteint",
    description: "Le compte AWB ***4567 a atteint le seuil minimum de 100 000 MAD",
    time: "Il y a 15 min",
    isNew: true,
  },
  {
    id: "2",
    type: "warning",
    title: "Echeance proche",
    description: "Virement programme de 500 000 MAD prevu dans 2 jours",
    time: "Il y a 1h",
    isNew: true,
  },
  {
    id: "3",
    type: "info",
    title: "Rapprochement termine",
    description: "Le rapprochement automatique du 23/01 est termine avec succes",
    time: "Il y a 3h",
    isNew: false,
  },
]

const alertConfig = {
  critical: {
    icon: AlertCircle,
    bg: "bg-[#FEE2E2]",
    border: "border-l-[#DC2626]",
    iconColor: "text-[#DC2626]",
    badgeClass: "bg-[#DC2626] text-white",
  },
  warning: {
    icon: AlertTriangle,
    bg: "bg-[#FEF3C7]",
    border: "border-l-[#D97706]",
    iconColor: "text-[#D97706]",
    badgeClass: "bg-[#D97706] text-white",
  },
  info: {
    icon: Info,
    bg: "bg-[#EEF3FC]",
    border: "border-l-[#3B6FD4]",
    iconColor: "text-[#3B6FD4]",
    badgeClass: "bg-[#3B6FD4] text-white",
  },
}

export function AlertsPanel() {
  return (
    <Card className="border-[#DDE3EF] shadow-sm">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-2">
          <Bell className="h-5 w-5 text-[#1B2E5E]" />
          <CardTitle className="text-lg font-semibold text-[#1E293B]">
            Alertes
          </CardTitle>
          <Badge className="bg-[#DC2626] text-white text-xs h-5 px-1.5">
            3
          </Badge>
        </div>
        <CardAction>
          <Button variant="ghost" size="sm" className="h-8 text-[#3B6FD4]">
            Tout marquer comme lu
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="px-0">
        <div className="space-y-2 px-6">
          {alerts.map((alert) => {
            const config = alertConfig[alert.type]
            const AlertIcon = config.icon
            return (
              <div
                key={alert.id}
                className={cn(
                  "relative flex gap-3 rounded-lg border-l-4 p-4 transition-all",
                  config.bg,
                  config.border
                )}
              >
                <div className={cn("mt-0.5", config.iconColor)}>
                  <AlertIcon className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium text-[#1E293B]">
                          {alert.title}
                        </p>
                        {alert.isNew && (
                          <Badge className={cn("text-[10px] h-4 px-1", config.badgeClass)}>
                            Nouveau
                          </Badge>
                        )}
                      </div>
                      <p className="mt-1 text-sm text-[#64748B]">
                        {alert.description}
                      </p>
                      <p className="mt-2 text-xs text-[#94A3B8]">
                        {alert.time}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 shrink-0 text-[#94A3B8] hover:text-[#64748B]"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        <div className="mt-4 px-6">
          <Button variant="outline" className="w-full border-[#DDE3EF]">
            Voir toutes les alertes
            <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
