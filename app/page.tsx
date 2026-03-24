"use client"

import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { TreasurySidebar, TopHeader } from "@/components/treasury-sidebar"
import { KPICards } from "@/components/dashboard/kpi-cards"
import { PositionChart } from "@/components/dashboard/position-chart"
import { AccountsTable } from "@/components/dashboard/accounts-table"
import { RecentTransactions } from "@/components/dashboard/recent-transactions"
import { AlertsPanel } from "@/components/dashboard/alerts-panel"
import { QuickActions } from "@/components/dashboard/quick-actions"
import { Calendar, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function DashboardPage() {
  const currentDate = new Date().toLocaleDateString("fr-FR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <SidebarProvider>
      <TreasurySidebar />
      <SidebarInset>
        <TopHeader />
        <main className="flex-1 overflow-auto bg-[#F4F6FB]">
          <div className="p-6">
            {/* Page Header */}
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-2xl font-bold text-[#1B2E5E]">
                  Tableau de Bord
                </h1>
                <div className="mt-1 flex items-center gap-2 text-sm text-[#64748B]">
                  <Calendar className="h-4 w-4" />
                  <span className="capitalize">{currentDate}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline" className="h-9 border-[#DDE3EF] bg-white">
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Actualiser
                </Button>
                <Button className="h-9 bg-[#1B2E5E] hover:bg-[#2A4580]">
                  Exporter
                </Button>
              </div>
            </div>

            {/* KPI Cards */}
            <KPICards />

            {/* Main Content Grid */}
            <div className="mt-6 grid gap-6 lg:grid-cols-3">
              {/* Left Column - 2/3 width */}
              <div className="space-y-6 lg:col-span-2">
                <PositionChart />
                <AccountsTable />
                <RecentTransactions />
              </div>

              {/* Right Column - 1/3 width */}
              <div className="space-y-6">
                <QuickActions />
                <AlertsPanel />
              </div>
            </div>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
