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
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogDescription } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ReferenceLine,
} from "recharts"
import {
  TrendingUp,
  TrendingDown,
  Plus,
  Download,
  Upload,
  Filter,
  Calendar as CalendarIcon,
  ArrowUpRight,
  ArrowDownRight,
  Target,
  AlertTriangle,
  CheckCircle2,
  MoreHorizontal,
  Edit,
  Trash2,
  Copy,
  FileSpreadsheet,
} from "lucide-react"
import { cn } from "@/lib/utils"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { format } from "date-fns"
import { fr } from "date-fns/locale"

// Forecast data
const forecastData = [
  { period: "S1", encaissements: 8500000, decaissements: 7200000, solde: 9300000 },
  { period: "S2", encaissements: 9200000, decaissements: 8100000, solde: 10400000 },
  { period: "S3", encaissements: 7800000, decaissements: 9500000, solde: 8700000 },
  { period: "S4", encaissements: 10500000, decaissements: 8800000, solde: 10400000 },
  { period: "S5", encaissements: 11200000, decaissements: 9200000, solde: 12400000 },
  { period: "S6", encaissements: 9800000, decaissements: 10500000, solde: 11700000 },
  { period: "S7", encaissements: 12000000, decaissements: 9800000, solde: 13900000 },
  { period: "S8", encaissements: 10500000, decaissements: 11200000, solde: 13200000 },
]

// Forecast entries
const forecastEntries = [
  {
    id: "1",
    date: "28/01/2024",
    type: "encaissement",
    category: "Ventes",
    description: "Reglement client ABC SARL",
    amount: 450000,
    probability: 95,
    status: "confirmed",
    recurring: false,
  },
  {
    id: "2",
    date: "30/01/2024",
    type: "decaissement",
    category: "Fournisseurs",
    description: "Paiement facture XYZ Industries",
    amount: 280000,
    probability: 100,
    status: "confirmed",
    recurring: false,
  },
  {
    id: "3",
    date: "31/01/2024",
    type: "decaissement",
    category: "Salaires",
    description: "Paie janvier 2024",
    amount: 1250000,
    probability: 100,
    status: "confirmed",
    recurring: true,
  },
  {
    id: "4",
    date: "05/02/2024",
    type: "encaissement",
    category: "Ventes",
    description: "Contrat projet DEF",
    amount: 850000,
    probability: 70,
    status: "pending",
    recurring: false,
  },
  {
    id: "5",
    date: "10/02/2024",
    type: "decaissement",
    category: "Charges",
    description: "Loyer bureaux Q1",
    amount: 120000,
    probability: 100,
    status: "confirmed",
    recurring: true,
  },
  {
    id: "6",
    date: "15/02/2024",
    type: "encaissement",
    category: "Ventes",
    description: "Facture client GHI",
    amount: 320000,
    probability: 60,
    status: "draft",
    recurring: false,
  },
]

// Variance data
const varianceData = [
  { period: "Jan W1", prevu: 8500000, reel: 8200000, ecart: -300000 },
  { period: "Jan W2", prevu: 9200000, reel: 9500000, ecart: 300000 },
  { period: "Jan W3", prevu: 8800000, reel: 8100000, ecart: -700000 },
  { period: "Jan W4", prevu: 10500000, reel: 10800000, ecart: 300000 },
]

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("fr-MA", {
    style: "decimal",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value) + " MAD"
}

const formatShortCurrency = (value: number) => {
  if (Math.abs(value) >= 1000000) {
    return `${(value / 1000000).toFixed(1)}M`
  }
  return `${(value / 1000).toFixed(0)}K`
}

const statusConfig = {
  confirmed: { label: "Confirme", className: "bg-[#DCFCE7] text-[#16A34A] border-[#16A34A]/20" },
  pending: { label: "En attente", className: "bg-[#FEF3C7] text-[#D97706] border-[#D97706]/20" },
  draft: { label: "Brouillon", className: "bg-[#F1F5F9] text-[#64748B] border-[#64748B]/20" },
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border border-[#DDE3EF] bg-white p-3 shadow-lg">
        <p className="mb-2 text-sm font-medium text-[#1E293B]">{label}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center gap-2 text-sm">
            <div
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-[#64748B]">{entry.name}:</span>
            <span className="font-medium text-[#1E293B]">
              {formatCurrency(entry.value)}
            </span>
          </div>
        ))}
      </div>
    )
  }
  return null
}

export default function PrevisionsPage() {
  const [isNewEntryOpen, setIsNewEntryOpen] = useState(false)
  const [selectedDate, setSelectedDate] = useState<Date>()

  // Calculate totals
  const totalEncaissements = forecastEntries
    .filter(e => e.type === "encaissement")
    .reduce((sum, e) => sum + e.amount, 0)
  const totalDecaissements = forecastEntries
    .filter(e => e.type === "decaissement")
    .reduce((sum, e) => sum + e.amount, 0)
  const soldePrevu = totalEncaissements - totalDecaissements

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
                  Previsions de Tresorerie
                </h1>
                <p className="mt-1 text-sm text-[#64748B]">
                  Planification et suivi des flux financiers
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline" className="h-9 border-[#DDE3EF] bg-white">
                  <Upload className="mr-2 h-4 w-4" />
                  Importer
                </Button>
                <Button variant="outline" className="h-9 border-[#DDE3EF] bg-white">
                  <Download className="mr-2 h-4 w-4" />
                  Exporter
                </Button>
                <Dialog open={isNewEntryOpen} onOpenChange={setIsNewEntryOpen}>
                  <DialogTrigger asChild>
                    <Button className="h-9 bg-[#1B2E5E] hover:bg-[#2A4580]">
                      <Plus className="mr-2 h-4 w-4" />
                      Nouvelle prevision
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[500px]">
                    <DialogHeader>
                      <DialogTitle>Nouvelle prevision</DialogTitle>
                      <DialogDescription>
                        Ajoutez une nouvelle entree previsionnelle
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid gap-2">
                        <Label>Type</Label>
                        <Select>
                          <SelectTrigger className="border-[#DDE3EF]">
                            <SelectValue placeholder="Selectionner le type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="encaissement">Encaissement</SelectItem>
                            <SelectItem value="decaissement">Decaissement</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid gap-2">
                        <Label>Categorie</Label>
                        <Select>
                          <SelectTrigger className="border-[#DDE3EF]">
                            <SelectValue placeholder="Selectionner la categorie" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="ventes">Ventes</SelectItem>
                            <SelectItem value="fournisseurs">Fournisseurs</SelectItem>
                            <SelectItem value="salaires">Salaires</SelectItem>
                            <SelectItem value="charges">Charges</SelectItem>
                            <SelectItem value="investissements">Investissements</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid gap-2">
                        <Label>Date prevue</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button variant="outline" className="justify-start text-left font-normal border-[#DDE3EF]">
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {selectedDate ? format(selectedDate, "PPP", { locale: fr }) : "Selectionner une date"}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0">
                            <Calendar
                              mode="single"
                              selected={selectedDate}
                              onSelect={setSelectedDate}
                              initialFocus
                            />
                          </PopoverContent>
                        </Popover>
                      </div>
                      <div className="grid gap-2">
                        <Label>Montant (MAD)</Label>
                        <Input type="number" placeholder="0" className="border-[#DDE3EF]" />
                      </div>
                      <div className="grid gap-2">
                        <Label>Description</Label>
                        <Textarea placeholder="Description de la prevision..." className="border-[#DDE3EF]" />
                      </div>
                      <div className="grid gap-2">
                        <Label>Probabilite de realisation (%)</Label>
                        <Select defaultValue="100">
                          <SelectTrigger className="border-[#DDE3EF]">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="100">100% - Certain</SelectItem>
                            <SelectItem value="90">90% - Tres probable</SelectItem>
                            <SelectItem value="70">70% - Probable</SelectItem>
                            <SelectItem value="50">50% - Possible</SelectItem>
                            <SelectItem value="30">30% - Peu probable</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setIsNewEntryOpen(false)}>
                        Annuler
                      </Button>
                      <Button className="bg-[#1B2E5E] hover:bg-[#2A4580]" onClick={() => setIsNewEntryOpen(false)}>
                        Enregistrer
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </div>

            {/* KPI Cards */}
            <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Card className="border-[#DDE3EF] shadow-sm">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-[#64748B]">Encaissements Prevus</p>
                      <p className="mt-1 text-2xl font-bold text-[#16A34A]">
                        {formatCurrency(totalEncaissements)}
                      </p>
                      <div className="mt-2 flex items-center gap-1">
                        <ArrowUpRight className="h-4 w-4 text-[#16A34A]" />
                        <span className="text-sm text-[#16A34A]">+12.5%</span>
                        <span className="text-xs text-[#64748B]">vs mois precedent</span>
                      </div>
                    </div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#DCFCE7]">
                      <TrendingUp className="h-6 w-6 text-[#16A34A]" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-[#DDE3EF] shadow-sm">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-[#64748B]">Decaissements Prevus</p>
                      <p className="mt-1 text-2xl font-bold text-[#DC2626]">
                        {formatCurrency(totalDecaissements)}
                      </p>
                      <div className="mt-2 flex items-center gap-1">
                        <ArrowDownRight className="h-4 w-4 text-[#DC2626]" />
                        <span className="text-sm text-[#DC2626]">+8.2%</span>
                        <span className="text-xs text-[#64748B]">vs mois precedent</span>
                      </div>
                    </div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FEE2E2]">
                      <TrendingDown className="h-6 w-6 text-[#DC2626]" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-[#DDE3EF] shadow-sm">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-[#64748B]">Solde Prevu</p>
                      <p className={cn(
                        "mt-1 text-2xl font-bold",
                        soldePrevu >= 0 ? "text-[#1B2E5E]" : "text-[#DC2626]"
                      )}>
                        {formatCurrency(soldePrevu)}
                      </p>
                      <p className="mt-2 text-xs text-[#64748B]">A fin de periode</p>
                    </div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EEF3FC]">
                      <Target className="h-6 w-6 text-[#3B6FD4]" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-[#DDE3EF] shadow-sm">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-[#64748B]">Taux de Realisation</p>
                      <p className="mt-1 text-2xl font-bold text-[#1B2E5E]">92.5%</p>
                      <div className="mt-2 flex items-center gap-2">
                        <Badge className="bg-[#DCFCE7] text-[#16A34A] text-xs">Excellent</Badge>
                      </div>
                    </div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#DCFCE7]">
                      <CheckCircle2 className="h-6 w-6 text-[#16A34A]" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Tabs defaultValue="forecast" className="space-y-6">
              <TabsList className="bg-white border border-[#DDE3EF]">
                <TabsTrigger value="forecast" className="data-[state=active]:bg-[#1B2E5E] data-[state=active]:text-white">
                  Previsions
                </TabsTrigger>
                <TabsTrigger value="entries" className="data-[state=active]:bg-[#1B2E5E] data-[state=active]:text-white">
                  Entrees
                </TabsTrigger>
                <TabsTrigger value="variance" className="data-[state=active]:bg-[#1B2E5E] data-[state=active]:text-white">
                  Ecarts
                </TabsTrigger>
              </TabsList>

              <TabsContent value="forecast" className="space-y-6">
                <Card className="border-[#DDE3EF] shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-[#1E293B]">
                      Previsions de Flux
                    </CardTitle>
                    <CardDescription>
                      Evolution previsionnelle sur 8 semaines
                    </CardDescription>
                    <CardAction>
                      <div className="flex items-center gap-2">
                        <Select defaultValue="8w">
                          <SelectTrigger className="h-9 w-[140px] border-[#DDE3EF]">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="4w">4 semaines</SelectItem>
                            <SelectItem value="8w">8 semaines</SelectItem>
                            <SelectItem value="12w">12 semaines</SelectItem>
                            <SelectItem value="6m">6 mois</SelectItem>
                          </SelectContent>
                        </Select>
                        <Button variant="outline" size="icon" className="h-9 w-9 border-[#DDE3EF]">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardAction>
                  </CardHeader>
                  <CardContent>
                    <div className="h-[400px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={forecastData} margin={{ top: 20, right: 20, left: 0, bottom: 0 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#DDE3EF" vertical={false} />
                          <XAxis
                            dataKey="period"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: "#64748B", fontSize: 12 }}
                          />
                          <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: "#64748B", fontSize: 12 }}
                            tickFormatter={formatShortCurrency}
                          />
                          <Tooltip content={<CustomTooltip />} />
                          <Legend
                            verticalAlign="top"
                            align="right"
                            wrapperStyle={{ paddingBottom: 20 }}
                          />
                          <ReferenceLine y={10000000} stroke="#D97706" strokeDasharray="5 5" />
                          <Bar
                            dataKey="encaissements"
                            name="Encaissements"
                            fill="#16A34A"
                            radius={[4, 4, 0, 0]}
                          />
                          <Bar
                            dataKey="decaissements"
                            name="Decaissements"
                            fill="#DC2626"
                            radius={[4, 4, 0, 0]}
                          />
                          <Area
                            type="monotone"
                            dataKey="solde"
                            name="Solde"
                            stroke="#3B6FD4"
                            strokeWidth={2}
                            fill="transparent"
                          />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="entries" className="space-y-6">
                <Card className="border-[#DDE3EF] shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-[#1E293B]">
                      Entrees Previsionnelles
                    </CardTitle>
                    <CardAction>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" className="h-9 border-[#DDE3EF]">
                          <Filter className="mr-2 h-4 w-4" />
                          Filtres
                        </Button>
                        <Button variant="outline" size="icon" className="h-9 w-9 border-[#DDE3EF]">
                          <FileSpreadsheet className="h-4 w-4" />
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
                          <TableHead className="text-xs font-medium text-[#64748B]">CATEGORIE</TableHead>
                          <TableHead className="text-xs font-medium text-[#64748B]">DESCRIPTION</TableHead>
                          <TableHead className="text-xs font-medium text-[#64748B]">PROBABILITE</TableHead>
                          <TableHead className="text-right text-xs font-medium text-[#64748B]">MONTANT</TableHead>
                          <TableHead className="text-xs font-medium text-[#64748B]">STATUT</TableHead>
                          <TableHead className="pr-6 text-right text-xs font-medium text-[#64748B]">ACTIONS</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {forecastEntries.map((entry) => (
                          <TableRow key={entry.id} className="border-[#DDE3EF] hover:bg-[#F4F6FB]/50">
                            <TableCell className="pl-6">
                              <span className="text-sm font-medium text-[#1E293B]">{entry.date}</span>
                            </TableCell>
                            <TableCell>
                              <Badge
                                variant="outline"
                                className={cn(
                                  "text-xs",
                                  entry.type === "encaissement"
                                    ? "border-[#16A34A]/20 bg-[#DCFCE7] text-[#16A34A]"
                                    : "border-[#DC2626]/20 bg-[#FEE2E2] text-[#DC2626]"
                                )}
                              >
                                {entry.type === "encaissement" ? "Encaissement" : "Decaissement"}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-sm text-[#64748B]">{entry.category}</TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <span className="text-sm text-[#1E293B]">{entry.description}</span>
                                {entry.recurring && (
                                  <Badge variant="outline" className="text-[10px] border-[#3B6FD4]/20 bg-[#EEF3FC] text-[#3B6FD4]">
                                    Recurrent
                                  </Badge>
                                )}
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <div className="h-2 w-16 rounded-full bg-[#DDE3EF]">
                                  <div
                                    className={cn(
                                      "h-full rounded-full",
                                      entry.probability >= 90 ? "bg-[#16A34A]" :
                                      entry.probability >= 70 ? "bg-[#3B6FD4]" :
                                      entry.probability >= 50 ? "bg-[#D97706]" : "bg-[#DC2626]"
                                    )}
                                    style={{ width: `${entry.probability}%` }}
                                  />
                                </div>
                                <span className="text-xs text-[#64748B]">{entry.probability}%</span>
                              </div>
                            </TableCell>
                            <TableCell className="text-right">
                              <span className={cn(
                                "font-semibold",
                                entry.type === "encaissement" ? "text-[#16A34A]" : "text-[#DC2626]"
                              )}>
                                {entry.type === "encaissement" ? "+" : "-"}
                                {formatCurrency(entry.amount)}
                              </span>
                            </TableCell>
                            <TableCell>
                              <Badge
                                variant="outline"
                                className={cn("text-xs", statusConfig[entry.status].className)}
                              >
                                {statusConfig[entry.status].label}
                              </Badge>
                            </TableCell>
                            <TableCell className="pr-6 text-right">
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="icon" className="h-8 w-8">
                                    <MoreHorizontal className="h-4 w-4 text-[#64748B]" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem>
                                    <Edit className="mr-2 h-4 w-4" />
                                    Modifier
                                  </DropdownMenuItem>
                                  <DropdownMenuItem>
                                    <Copy className="mr-2 h-4 w-4" />
                                    Dupliquer
                                  </DropdownMenuItem>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem className="text-[#DC2626]">
                                    <Trash2 className="mr-2 h-4 w-4" />
                                    Supprimer
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="variance" className="space-y-6">
                <Card className="border-[#DDE3EF] shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-[#1E293B]">
                      Analyse des Ecarts
                    </CardTitle>
                    <CardDescription>
                      Comparaison previsions vs realisations
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow className="border-[#DDE3EF] hover:bg-transparent">
                          <TableHead className="text-xs font-medium text-[#64748B]">PERIODE</TableHead>
                          <TableHead className="text-right text-xs font-medium text-[#64748B]">PREVU</TableHead>
                          <TableHead className="text-right text-xs font-medium text-[#64748B]">REEL</TableHead>
                          <TableHead className="text-right text-xs font-medium text-[#64748B]">ECART</TableHead>
                          <TableHead className="text-right text-xs font-medium text-[#64748B]">ECART %</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {varianceData.map((row, index) => {
                          const ecartPct = ((row.ecart / row.prevu) * 100).toFixed(1)
                          return (
                            <TableRow key={index} className="border-[#DDE3EF] hover:bg-[#F4F6FB]/50">
                              <TableCell className="font-medium text-[#1E293B]">{row.period}</TableCell>
                              <TableCell className="text-right text-[#64748B]">{formatCurrency(row.prevu)}</TableCell>
                              <TableCell className="text-right text-[#1E293B] font-medium">{formatCurrency(row.reel)}</TableCell>
                              <TableCell className="text-right">
                                <span className={cn(
                                  "font-semibold",
                                  row.ecart >= 0 ? "text-[#16A34A]" : "text-[#DC2626]"
                                )}>
                                  {row.ecart >= 0 ? "+" : ""}{formatCurrency(row.ecart)}
                                </span>
                              </TableCell>
                              <TableCell className="text-right">
                                <Badge
                                  variant="outline"
                                  className={cn(
                                    "text-xs",
                                    row.ecart >= 0
                                      ? "border-[#16A34A]/20 bg-[#DCFCE7] text-[#16A34A]"
                                      : "border-[#DC2626]/20 bg-[#FEE2E2] text-[#DC2626]"
                                  )}
                                >
                                  {row.ecart >= 0 ? "+" : ""}{ecartPct}%
                                </Badge>
                              </TableCell>
                            </TableRow>
                          )
                        })}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
