"use client"

import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Wallet, Building2, ArrowUpRight, ArrowDownRight, AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"

interface KPICardProps {
  title: string
  value: string
  trend?: {
    value: string
    direction: "up" | "down"
  }
  icon: React.ReactNode
  variant?: "default" | "primary" | "success" | "warning" | "error"
  subtitle?: string
}

function KPICard({ title, value, trend, icon, variant = "default", subtitle }: KPICardProps) {
  const variantStyles = {
    default: "bg-white border-[#DDE3EF]",
    primary: "bg-[#1B2E5E] text-white border-[#1B2E5E]",
    success: "bg-white border-[#DDE3EF]",
    warning: "bg-white border-[#DDE3EF]",
    error: "bg-white border-[#DDE3EF]",
  }

  const iconBgStyles = {
    default: "bg-[#EEF3FC] text-[#3B6FD4]",
    primary: "bg-white/10 text-white",
    success: "bg-[#DCFCE7] text-[#16A34A]",
    warning: "bg-[#FEF3C7] text-[#D97706]",
    error: "bg-[#FEE2E2] text-[#DC2626]",
  }

  const trendStyles = {
    up: "text-[#16A34A] bg-[#DCFCE7]",
    down: "text-[#DC2626] bg-[#FEE2E2]",
  }

  return (
    <Card className={cn("relative overflow-hidden border shadow-sm", variantStyles[variant])}>
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className={cn(
              "text-sm font-medium",
              variant === "primary" ? "text-white/70" : "text-[#64748B]"
            )}>
              {title}
            </p>
            <p className={cn(
              "mt-2 text-2xl font-bold tracking-tight",
              variant === "primary" ? "text-white" : "text-[#1E293B]"
            )}>
              {value}
            </p>
            {subtitle && (
              <p className={cn(
                "mt-1 text-xs",
                variant === "primary" ? "text-white/60" : "text-[#94A3B8]"
              )}>
                {subtitle}
              </p>
            )}
            {trend && (
              <div className="mt-3 flex items-center gap-1.5">
                <span className={cn(
                  "inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-medium",
                  trendStyles[trend.direction]
                )}>
                  {trend.direction === "up" ? (
                    <ArrowUpRight className="h-3 w-3" />
                  ) : (
                    <ArrowDownRight className="h-3 w-3" />
                  )}
                  {trend.value}
                </span>
                <span className={cn(
                  "text-xs",
                  variant === "primary" ? "text-white/60" : "text-[#94A3B8]"
                )}>
                  vs mois precedent
                </span>
              </div>
            )}
          </div>
          <div className={cn(
            "flex h-12 w-12 items-center justify-center rounded-xl",
            iconBgStyles[variant]
          )}>
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export function KPICards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <KPICard
        title="Position Nette Globale"
        value="12 450 000 MAD"
        trend={{ value: "+5.2%", direction: "up" }}
        icon={<Wallet className="h-6 w-6" />}
        variant="primary"
      />
      <KPICard
        title="Solde Comptes Courants"
        value="8 320 000 MAD"
        trend={{ value: "+2.8%", direction: "up" }}
        icon={<Building2 className="h-6 w-6" />}
        variant="success"
      />
      <KPICard
        title="Previsions J+30"
        value="15 200 000 MAD"
        subtitle="Ecart: +820 000 MAD"
        icon={<TrendingUp className="h-6 w-6" />}
        variant="default"
      />
      <KPICard
        title="Alertes Actives"
        value="3"
        subtitle="2 seuils depasses"
        icon={<AlertCircle className="h-6 w-6" />}
        variant="warning"
      />
    </div>
  )
}
