"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  ArrowRightLeft, 
  Layers, 
  FileBarChart, 
  Plus, 
  Download,
  Upload,
  RefreshCw,
  Calculator
} from "lucide-react"
import Link from "next/link"

const quickActions = [
  {
    title: "Nouveau virement",
    description: "Initier un virement unitaire ou masse",
    icon: ArrowRightLeft,
    href: "/virements/nouveau",
    color: "bg-[#3B6FD4]",
  },
  {
    title: "Cash Pooling",
    description: "Equilibrage inter-comptes",
    icon: Layers,
    href: "/cash-pooling",
    color: "bg-[#16A34A]",
  },
  {
    title: "Generer rapport",
    description: "Exporter un rapport personnalise",
    icon: FileBarChart,
    href: "/reporting",
    color: "bg-[#7C3AED]",
  },
  {
    title: "Importer releves",
    description: "Charger des releves bancaires",
    icon: Upload,
    href: "/import",
    color: "bg-[#D97706]",
  },
]

export function QuickActions() {
  return (
    <Card className="border-[#DDE3EF] shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold text-[#1E293B]">
          Actions Rapides
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          {quickActions.map((action) => (
            <Link key={action.title} href={action.href}>
              <div className="group flex flex-col gap-3 rounded-xl border border-[#DDE3EF] p-4 transition-all hover:border-[#3B6FD4] hover:shadow-md cursor-pointer">
                <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${action.color}`}>
                  <action.icon className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-[#1E293B] group-hover:text-[#3B6FD4] transition-colors">
                    {action.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[#64748B]">
                    {action.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
