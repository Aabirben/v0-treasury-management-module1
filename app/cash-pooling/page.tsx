"use client"

import { useState } from "react"
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { TreasurySidebar, TopHeader } from "@/components/treasury-sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardAction, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Switch } from "@/components/ui/switch"
import { 
  Layers, 
  Play, 
  Pause, 
  Settings, 
  History, 
  ArrowRight, 
  ArrowUpRight, 
  ArrowDownLeft,
  Building2,
  Target,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  Clock,
  RefreshCw,
  Download,
  Plus,
  ChevronRight,
  MoreHorizontal
} from "lucide-react"
import { cn } from "@/lib/utils"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

// Pool configuration data
const poolConfig = {
  name: "Pool Principal MAD",
  masterAccount: {
    bank: "Attijariwafa Bank",
    number: "007 780 0001234567 89",
    balance: 12450000,
    targetBalance: 10000000,
  },
  participantAccounts: [
    {
      id: "1",
      bank: "BMCE Bank",
      number: "011 780 0009876543 21",
      balance: 2150000,
      targetBalance: 500000,
      contribution: 1650000,
      status: "active",
    },
    {
      id: "2",
      bank: "Banque Populaire",
      number: "164 780 0005432109 87",
      balance: 1920000,
      targetBalance: 300000,
      contribution: 1620000,
      status: "active",
    },
    {
      id: "3",
      bank: "CIH Bank",
      number: "230 780 0001122334 45",
      balance: 850000,
      targetBalance: 200000,
      contribution: 650000,
      status: "pending",
    },
  ],
  rules: {
    frequency: "Quotidien",
    executionTime: "18:00",
    minTransfer: 10000,
    autoExecute: true,
  },
}

// History data
const poolingHistory = [
  {
    id: "1",
    date: "24/01/2024",
    time: "18:00",
    type: "sweep",
    from: "BMCE Bank",
    to: "Attijariwafa Bank",
    amount: 1250000,
    status: "completed",
  },
  {
    id: "2",
    date: "24/01/2024",
    time: "18:00",
    type: "sweep",
    from: "Banque Populaire",
    to: "Attijariwafa Bank",
    amount: 980000,
    status: "completed",
  },
  {
    id: "3",
    date: "23/01/2024",
    time: "18:00",
    type: "funding",
    from: "Attijariwafa Bank",
    to: "CIH Bank",
    amount: 200000,
    status: "completed",
  },
  {
    id: "4",
    date: "23/01/2024",
    time: "18:00",
    type: "sweep",
    from: "BMCE Bank",
    to: "Attijariwafa Bank",
    amount: 850000,
    status: "failed",
  },
]

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("fr-MA", {
    style: "decimal",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value) + " MAD"
}

export default function CashPoolingPage() {
  const [isPoolActive, setIsPoolActive] = useState(true)

  const totalPoolBalance = poolConfig.masterAccount.balance + 
    poolConfig.participantAccounts.reduce((sum, acc) => sum + acc.balance, 0)

  const utilizationRate = (totalPoolBalance / 20000000) * 100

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
                  Cash Pooling
                </h1>
                <p className="mt-1 text-sm text-[#64748B]">
                  Gestion centralisee de la tresorerie multi-comptes
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 rounded-lg border border-[#DDE3EF] bg-white px-4 py-2">
                  <span className="text-sm text-[#64748B]">Pool actif</span>
                  <Switch
                    checked={isPoolActive}
                    onCheckedChange={setIsPoolActive}
                    className="data-[state=checked]:bg-[#16A34A]"
                  />
                </div>
                <Button variant="outline" className="h-9 border-[#DDE3EF] bg-white">
                  <Settings className="mr-2 h-4 w-4" />
                  Parametres
                </Button>
                <Button className="h-9 bg-[#1B2E5E] hover:bg-[#2A4580]">
                  <Play className="mr-2 h-4 w-4" />
                  Executer maintenant
                </Button>
              </div>
            </div>

            {/* KPI Cards */}
            <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Card className="border-[#DDE3EF] shadow-sm">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-[#64748B]">Solde Pool Total</p>
                      <p className="mt-1 text-2xl font-bold text-[#1B2E5E]">
                        {formatCurrency(totalPoolBalance)}
                      </p>
                    </div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EEF3FC]">
                      <Layers className="h-6 w-6 text-[#3B6FD4]" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-[#DDE3EF] shadow-sm">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-[#64748B]">Compte Centralisateur</p>
                      <p className="mt-1 text-2xl font-bold text-[#1B2E5E]">
                        {formatCurrency(poolConfig.masterAccount.balance)}
                      </p>
                    </div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#DCFCE7]">
                      <Building2 className="h-6 w-6 text-[#16A34A]" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-[#DDE3EF] shadow-sm">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-[#64748B]">Taux d'Utilisation</p>
                      <p className="mt-1 text-2xl font-bold text-[#1B2E5E]">
                        {utilizationRate.toFixed(1)}%
                      </p>
                      <Progress value={utilizationRate} className="mt-2 h-2" />
                    </div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FEF3C7]">
                      <Target className="h-6 w-6 text-[#D97706]" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-[#DDE3EF] shadow-sm">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-[#64748B]">Economies Estimees</p>
                      <p className="mt-1 text-2xl font-bold text-[#16A34A]">
                        +125 000 MAD
                      </p>
                      <p className="mt-1 text-xs text-[#64748B]">Ce mois-ci</p>
                    </div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#DCFCE7]">
                      <TrendingUp className="h-6 w-6 text-[#16A34A]" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Tabs defaultValue="structure" className="space-y-6">
              <TabsList className="bg-white border border-[#DDE3EF]">
                <TabsTrigger value="structure" className="data-[state=active]:bg-[#1B2E5E] data-[state=active]:text-white">
                  Structure du Pool
                </TabsTrigger>
                <TabsTrigger value="history" className="data-[state=active]:bg-[#1B2E5E] data-[state=active]:text-white">
                  Historique
                </TabsTrigger>
                <TabsTrigger value="rules" className="data-[state=active]:bg-[#1B2E5E] data-[state=active]:text-white">
                  Regles
                </TabsTrigger>
              </TabsList>

              <TabsContent value="structure" className="space-y-6">
                {/* Pool Visualization */}
                <Card className="border-[#DDE3EF] shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-[#1E293B]">
                      {poolConfig.name}
                    </CardTitle>
                    <CardDescription>
                      Configuration Zero Balancing avec centralisation quotidienne
                    </CardDescription>
                    <CardAction>
                      <Button variant="outline" size="sm" className="h-8 border-[#DDE3EF]">
                        <Plus className="mr-2 h-4 w-4" />
                        Ajouter compte
                      </Button>
                    </CardAction>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-col items-center">
                      {/* Master Account */}
                      <div className="mb-8 w-full max-w-md">
                        <div className="rounded-xl border-2 border-[#3B6FD4] bg-[#EEF3FC] p-6">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#1B2E5E]">
                                <Building2 className="h-6 w-6 text-white" />
                              </div>
                              <div>
                                <p className="text-sm font-medium text-[#64748B]">Compte Centralisateur</p>
                                <p className="text-lg font-bold text-[#1B2E5E]">{poolConfig.masterAccount.bank}</p>
                              </div>
                            </div>
                            <Badge className="bg-[#3B6FD4] text-white">Master</Badge>
                          </div>
                          <div className="mt-4 flex items-center justify-between border-t border-[#3B6FD4]/20 pt-4">
                            <div>
                              <p className="text-xs text-[#64748B]">Solde actuel</p>
                              <p className="text-xl font-bold text-[#1B2E5E]">{formatCurrency(poolConfig.masterAccount.balance)}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-xs text-[#64748B]">Solde cible</p>
                              <p className="text-lg font-semibold text-[#64748B]">{formatCurrency(poolConfig.masterAccount.targetBalance)}</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Flow Arrows */}
                      <div className="flex items-center gap-4 mb-8">
                        <div className="flex items-center gap-2 text-sm text-[#64748B]">
                          <ArrowUpRight className="h-4 w-4 text-[#16A34A]" />
                          <span>Sweep</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-[#64748B]">
                          <ArrowDownLeft className="h-4 w-4 text-[#D97706]" />
                          <span>Funding</span>
                        </div>
                      </div>

                      {/* Participant Accounts */}
                      <div className="grid w-full gap-4 md:grid-cols-3">
                        {poolConfig.participantAccounts.map((account) => (
                          <div
                            key={account.id}
                            className={cn(
                              "rounded-xl border p-4 transition-all",
                              account.status === "active" 
                                ? "border-[#DDE3EF] bg-white" 
                                : "border-[#FEF3C7] bg-[#FEF3C7]/50"
                            )}
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <div className="flex h-8 w-8 items-center justify-center rounded bg-[#1B2E5E] text-xs font-bold text-white">
                                  {account.bank.substring(0, 2).toUpperCase()}
                                </div>
                                <span className="text-sm font-medium text-[#1E293B]">{account.bank}</span>
                              </div>
                              <Badge
                                variant="outline"
                                className={cn(
                                  "text-xs",
                                  account.status === "active"
                                    ? "border-[#16A34A]/20 bg-[#DCFCE7] text-[#16A34A]"
                                    : "border-[#D97706]/20 bg-[#FEF3C7] text-[#D97706]"
                                )}
                              >
                                {account.status === "active" ? "Actif" : "En attente"}
                              </Badge>
                            </div>
                            <div className="mt-3 space-y-2">
                              <div className="flex justify-between text-sm">
                                <span className="text-[#64748B]">Solde</span>
                                <span className="font-semibold text-[#1E293B]">{formatCurrency(account.balance)}</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-[#64748B]">Cible</span>
                                <span className="text-[#64748B]">{formatCurrency(account.targetBalance)}</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-[#64748B]">Contribution</span>
                                <span className="font-semibold text-[#16A34A]">+{formatCurrency(account.contribution)}</span>
                              </div>
                            </div>
                            <div className="mt-3 flex justify-end">
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="icon" className="h-8 w-8">
                                    <MoreHorizontal className="h-4 w-4 text-[#64748B]" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem>Modifier seuils</DropdownMenuItem>
                                  <DropdownMenuItem>Suspendre</DropdownMenuItem>
                                  <DropdownMenuItem className="text-[#DC2626]">Retirer du pool</DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="history" className="space-y-6">
                <Card className="border-[#DDE3EF] shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-[#1E293B]">
                      Historique des Operations
                    </CardTitle>
                    <CardAction>
                      <div className="flex items-center gap-2">
                        <Select defaultValue="7j">
                          <SelectTrigger className="h-9 w-[120px] border-[#DDE3EF]">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="7j">7 jours</SelectItem>
                            <SelectItem value="30j">30 jours</SelectItem>
                            <SelectItem value="90j">90 jours</SelectItem>
                          </SelectContent>
                        </Select>
                        <Button variant="outline" size="icon" className="h-9 w-9 border-[#DDE3EF]">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardAction>
                  </CardHeader>
                  <CardContent className="px-0">
                    <Table>
                      <TableHeader>
                        <TableRow className="border-[#DDE3EF] hover:bg-transparent">
                          <TableHead className="pl-6 text-xs font-medium text-[#64748B]">DATE</TableHead>
                          <TableHead className="text-xs font-medium text-[#64748B]">TYPE</TableHead>
                          <TableHead className="text-xs font-medium text-[#64748B]">DE</TableHead>
                          <TableHead className="text-xs font-medium text-[#64748B]">VERS</TableHead>
                          <TableHead className="text-right text-xs font-medium text-[#64748B]">MONTANT</TableHead>
                          <TableHead className="pr-6 text-right text-xs font-medium text-[#64748B]">STATUT</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {poolingHistory.map((op) => (
                          <TableRow key={op.id} className="border-[#DDE3EF] hover:bg-[#F4F6FB]/50">
                            <TableCell className="pl-6">
                              <div>
                                <p className="text-sm font-medium text-[#1E293B]">{op.date}</p>
                                <p className="text-xs text-[#64748B]">{op.time}</p>
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge
                                variant="outline"
                                className={cn(
                                  "text-xs",
                                  op.type === "sweep"
                                    ? "border-[#16A34A]/20 bg-[#DCFCE7] text-[#16A34A]"
                                    : "border-[#D97706]/20 bg-[#FEF3C7] text-[#D97706]"
                                )}
                              >
                                {op.type === "sweep" ? "Sweep" : "Funding"}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-sm text-[#64748B]">{op.from}</TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <ArrowRight className="h-4 w-4 text-[#94A3B8]" />
                                <span className="text-sm text-[#64748B]">{op.to}</span>
                              </div>
                            </TableCell>
                            <TableCell className="text-right">
                              <span className="font-semibold text-[#1E293B]">{formatCurrency(op.amount)}</span>
                            </TableCell>
                            <TableCell className="pr-6 text-right">
                              <div className="flex items-center justify-end gap-2">
                                {op.status === "completed" ? (
                                  <>
                                    <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
                                    <span className="text-sm text-[#16A34A]">Termine</span>
                                  </>
                                ) : (
                                  <>
                                    <AlertCircle className="h-4 w-4 text-[#DC2626]" />
                                    <span className="text-sm text-[#DC2626]">Echoue</span>
                                  </>
                                )}
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="rules" className="space-y-6">
                <div className="grid gap-6 lg:grid-cols-2">
                  <Card className="border-[#DDE3EF] shadow-sm">
                    <CardHeader>
                      <CardTitle className="text-lg font-semibold text-[#1E293B]">
                        Regles d'Execution
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between rounded-lg border border-[#DDE3EF] p-4">
                        <div>
                          <p className="text-sm font-medium text-[#1E293B]">Frequence</p>
                          <p className="text-sm text-[#64748B]">Execution automatique</p>
                        </div>
                        <Select defaultValue="daily">
                          <SelectTrigger className="w-[150px] border-[#DDE3EF]">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="daily">Quotidien</SelectItem>
                            <SelectItem value="weekly">Hebdomadaire</SelectItem>
                            <SelectItem value="monthly">Mensuel</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="flex items-center justify-between rounded-lg border border-[#DDE3EF] p-4">
                        <div>
                          <p className="text-sm font-medium text-[#1E293B]">Heure d'execution</p>
                          <p className="text-sm text-[#64748B]">Heure de declenchement</p>
                        </div>
                        <Input 
                          type="time" 
                          defaultValue="18:00" 
                          className="w-[120px] border-[#DDE3EF]" 
                        />
                      </div>
                      <div className="flex items-center justify-between rounded-lg border border-[#DDE3EF] p-4">
                        <div>
                          <p className="text-sm font-medium text-[#1E293B]">Montant minimum</p>
                          <p className="text-sm text-[#64748B]">Seuil de transfert</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Input 
                            type="number" 
                            defaultValue="10000" 
                            className="w-[120px] border-[#DDE3EF]" 
                          />
                          <span className="text-sm text-[#64748B]">MAD</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between rounded-lg border border-[#DDE3EF] p-4">
                        <div>
                          <p className="text-sm font-medium text-[#1E293B]">Execution automatique</p>
                          <p className="text-sm text-[#64748B]">Sans validation manuelle</p>
                        </div>
                        <Switch defaultChecked className="data-[state=checked]:bg-[#16A34A]" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-[#DDE3EF] shadow-sm">
                    <CardHeader>
                      <CardTitle className="text-lg font-semibold text-[#1E293B]">
                        Alertes et Notifications
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between rounded-lg border border-[#DDE3EF] p-4">
                        <div>
                          <p className="text-sm font-medium text-[#1E293B]">Alerte seuil minimum</p>
                          <p className="text-sm text-[#64748B]">Notification si solde &lt; seuil</p>
                        </div>
                        <Switch defaultChecked className="data-[state=checked]:bg-[#16A34A]" />
                      </div>
                      <div className="flex items-center justify-between rounded-lg border border-[#DDE3EF] p-4">
                        <div>
                          <p className="text-sm font-medium text-[#1E293B]">Rapport quotidien</p>
                          <p className="text-sm text-[#64748B]">Email recapitulatif</p>
                        </div>
                        <Switch defaultChecked className="data-[state=checked]:bg-[#16A34A]" />
                      </div>
                      <div className="flex items-center justify-between rounded-lg border border-[#DDE3EF] p-4">
                        <div>
                          <p className="text-sm font-medium text-[#1E293B]">Alerte echec</p>
                          <p className="text-sm text-[#64748B]">Notification immediate</p>
                        </div>
                        <Switch defaultChecked className="data-[state=checked]:bg-[#16A34A]" />
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
