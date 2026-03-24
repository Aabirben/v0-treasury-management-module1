"use client"

import { useState } from "react"
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { TreasurySidebar, TopHeader } from "@/components/treasury-sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardAction, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  LineChart,
  Line,
} from "recharts"
import {
  FileBarChart,
  Download,
  Calendar as CalendarIcon,
  FileText,
  FilePieChart,
  FileSpreadsheet,
  Clock,
  CheckCircle2,
  RefreshCw,
  Plus,
  Eye,
  Trash2,
  MoreHorizontal,
  Star,
  Filter,
  Share2,
  Printer,
  Mail,
} from "lucide-react"
import { cn } from "@/lib/utils"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogDescription } from "@/components/ui/dialog"
import { format } from "date-fns"
import { fr } from "date-fns/locale"

// Report templates
const reportTemplates = [
  {
    id: "1",
    name: "Position de Tresorerie",
    description: "Vue consolidee de tous les comptes",
    icon: FileBarChart,
    category: "tresorerie",
    frequency: "Quotidien",
    lastGenerated: "24/01/2024 08:00",
    isFavorite: true,
  },
  {
    id: "2",
    name: "Flux de Tresorerie",
    description: "Analyse des encaissements et decaissements",
    icon: FilePieChart,
    category: "flux",
    frequency: "Hebdomadaire",
    lastGenerated: "22/01/2024 09:30",
    isFavorite: true,
  },
  {
    id: "3",
    name: "Previsions vs Realisations",
    description: "Comparaison et analyse des ecarts",
    icon: FileText,
    category: "previsions",
    frequency: "Mensuel",
    lastGenerated: "01/01/2024 10:00",
    isFavorite: false,
  },
  {
    id: "4",
    name: "Soldes Bancaires",
    description: "Details par compte et par banque",
    icon: FileSpreadsheet,
    category: "bancaire",
    frequency: "Quotidien",
    lastGenerated: "24/01/2024 07:00",
    isFavorite: false,
  },
  {
    id: "5",
    name: "Rapport Cash Pooling",
    description: "Operations de centralisation",
    icon: FileBarChart,
    category: "pooling",
    frequency: "Quotidien",
    lastGenerated: "24/01/2024 18:30",
    isFavorite: true,
  },
  {
    id: "6",
    name: "Audit Trail",
    description: "Journal des operations et validations",
    icon: FileText,
    category: "audit",
    frequency: "Sur demande",
    lastGenerated: "20/01/2024 14:00",
    isFavorite: false,
  },
]

// Generated reports history
const generatedReports = [
  {
    id: "RPT-2024-0125",
    name: "Position de Tresorerie",
    date: "24/01/2024",
    time: "08:00",
    format: "PDF",
    size: "245 KB",
    status: "ready",
    generatedBy: "Systeme",
  },
  {
    id: "RPT-2024-0124",
    name: "Flux de Tresorerie Semaine 3",
    date: "22/01/2024",
    time: "09:30",
    format: "Excel",
    size: "1.2 MB",
    status: "ready",
    generatedBy: "Jean Dupont",
  },
  {
    id: "RPT-2024-0123",
    name: "Rapport Cash Pooling",
    date: "24/01/2024",
    time: "18:30",
    format: "PDF",
    size: "180 KB",
    status: "ready",
    generatedBy: "Systeme",
  },
  {
    id: "RPT-2024-0122",
    name: "Analyse Bancaire Q4 2023",
    date: "15/01/2024",
    time: "11:00",
    format: "Excel",
    size: "3.5 MB",
    status: "ready",
    generatedBy: "Marie Martin",
  },
]

// Cash flow by category
const cashFlowByCategory = [
  { name: "Ventes", value: 8500000, color: "#16A34A" },
  { name: "Fournisseurs", value: 4200000, color: "#DC2626" },
  { name: "Salaires", value: 2800000, color: "#D97706" },
  { name: "Charges", value: 1200000, color: "#7C3AED" },
  { name: "Investissements", value: 800000, color: "#3B6FD4" },
]

// Monthly trend
const monthlyTrend = [
  { month: "Sep", encaissements: 9200, decaissements: 8100 },
  { month: "Oct", encaissements: 10500, decaissements: 9200 },
  { month: "Nov", encaissements: 8800, decaissements: 9500 },
  { month: "Dec", encaissements: 12000, decaissements: 10800 },
  { month: "Jan", encaissements: 11500, decaissements: 9800 },
]

// Bank distribution
const bankDistribution = [
  { name: "Attijariwafa", value: 45 },
  { name: "BMCE", value: 25 },
  { name: "BP", value: 18 },
  { name: "CIH", value: 8 },
  { name: "SGMB", value: 4 },
]

const COLORS = ["#1B2E5E", "#3B6FD4", "#16A34A", "#D97706", "#7C3AED"]

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("fr-MA", {
    style: "decimal",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value) + " MAD"
}

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border border-[#DDE3EF] bg-white p-3 shadow-lg">
        <p className="text-sm font-medium text-[#1E293B]">{payload[0].name}</p>
        <p className="text-sm text-[#64748B]">
          {formatCurrency(payload[0].value)}
        </p>
      </div>
    )
  }
  return null
}

export default function ReportingPage() {
  const [isNewReportOpen, setIsNewReportOpen] = useState(false)
  const [selectedDateRange, setSelectedDateRange] = useState<{ from?: Date; to?: Date }>({})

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
                  Reporting
                </h1>
                <p className="mt-1 text-sm text-[#64748B]">
                  Tableaux de bord et rapports analytiques
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="h-9 border-[#DDE3EF] bg-white">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {selectedDateRange.from ? (
                        selectedDateRange.to ? (
                          <>
                            {format(selectedDateRange.from, "dd MMM", { locale: fr })} -{" "}
                            {format(selectedDateRange.to, "dd MMM yyyy", { locale: fr })}
                          </>
                        ) : (
                          format(selectedDateRange.from, "dd MMM yyyy", { locale: fr })
                        )
                      ) : (
                        "Periode"
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="end">
                    <Calendar
                      mode="range"
                      selected={selectedDateRange as any}
                      onSelect={(range) => setSelectedDateRange(range || {})}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
                <Dialog open={isNewReportOpen} onOpenChange={setIsNewReportOpen}>
                  <DialogTrigger asChild>
                    <Button className="h-9 bg-[#1B2E5E] hover:bg-[#2A4580]">
                      <Plus className="mr-2 h-4 w-4" />
                      Nouveau rapport
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[500px]">
                    <DialogHeader>
                      <DialogTitle>Generer un rapport</DialogTitle>
                      <DialogDescription>
                        Selectionnez le type de rapport et les parametres
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid gap-2">
                        <Label>Type de rapport</Label>
                        <Select>
                          <SelectTrigger className="border-[#DDE3EF]">
                            <SelectValue placeholder="Selectionner un rapport" />
                          </SelectTrigger>
                          <SelectContent>
                            {reportTemplates.map((template) => (
                              <SelectItem key={template.id} value={template.id}>
                                {template.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid gap-2">
                        <Label>Periode</Label>
                        <div className="grid grid-cols-2 gap-2">
                          <Input type="date" className="border-[#DDE3EF]" />
                          <Input type="date" className="border-[#DDE3EF]" />
                        </div>
                      </div>
                      <div className="grid gap-2">
                        <Label>Format de sortie</Label>
                        <Select defaultValue="pdf">
                          <SelectTrigger className="border-[#DDE3EF]">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pdf">PDF</SelectItem>
                            <SelectItem value="excel">Excel</SelectItem>
                            <SelectItem value="csv">CSV</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Options</Label>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <Checkbox id="graphs" defaultChecked />
                            <label htmlFor="graphs" className="text-sm text-[#64748B]">
                              Inclure les graphiques
                            </label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox id="details" defaultChecked />
                            <label htmlFor="details" className="text-sm text-[#64748B]">
                              Details par compte
                            </label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox id="email" />
                            <label htmlFor="email" className="text-sm text-[#64748B]">
                              Envoyer par email
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setIsNewReportOpen(false)}>
                        Annuler
                      </Button>
                      <Button className="bg-[#1B2E5E] hover:bg-[#2A4580]" onClick={() => setIsNewReportOpen(false)}>
                        <Download className="mr-2 h-4 w-4" />
                        Generer
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </div>

            <Tabs defaultValue="dashboard" className="space-y-6">
              <TabsList className="bg-white border border-[#DDE3EF]">
                <TabsTrigger value="dashboard" className="data-[state=active]:bg-[#1B2E5E] data-[state=active]:text-white">
                  Tableau de Bord
                </TabsTrigger>
                <TabsTrigger value="templates" className="data-[state=active]:bg-[#1B2E5E] data-[state=active]:text-white">
                  Modeles
                </TabsTrigger>
                <TabsTrigger value="history" className="data-[state=active]:bg-[#1B2E5E] data-[state=active]:text-white">
                  Historique
                </TabsTrigger>
              </TabsList>

              <TabsContent value="dashboard" className="space-y-6">
                {/* Charts Grid */}
                <div className="grid gap-6 lg:grid-cols-2">
                  {/* Cash Flow by Category */}
                  <Card className="border-[#DDE3EF] shadow-sm">
                    <CardHeader>
                      <CardTitle className="text-lg font-semibold text-[#1E293B]">
                        Repartition des Flux
                      </CardTitle>
                      <CardDescription>Par categorie ce mois</CardDescription>
                      <CardAction>
                        <Button variant="outline" size="icon" className="h-8 w-8 border-[#DDE3EF]">
                          <Download className="h-4 w-4" />
                        </Button>
                      </CardAction>
                    </CardHeader>
                    <CardContent>
                      <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={cashFlowByCategory}
                              cx="50%"
                              cy="50%"
                              innerRadius={60}
                              outerRadius={100}
                              paddingAngle={2}
                              dataKey="value"
                            >
                              {cashFlowByCategory.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                              ))}
                            </Pie>
                            <Tooltip content={<CustomTooltip />} />
                            <Legend
                              verticalAlign="bottom"
                              height={36}
                              formatter={(value) => (
                                <span className="text-sm text-[#64748B]">{value}</span>
                              )}
                            />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Monthly Trend */}
                  <Card className="border-[#DDE3EF] shadow-sm">
                    <CardHeader>
                      <CardTitle className="text-lg font-semibold text-[#1E293B]">
                        Evolution Mensuelle
                      </CardTitle>
                      <CardDescription>Encaissements vs Decaissements (K MAD)</CardDescription>
                      <CardAction>
                        <Button variant="outline" size="icon" className="h-8 w-8 border-[#DDE3EF]">
                          <Download className="h-4 w-4" />
                        </Button>
                      </CardAction>
                    </CardHeader>
                    <CardContent>
                      <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={monthlyTrend}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#DDE3EF" vertical={false} />
                            <XAxis
                              dataKey="month"
                              axisLine={false}
                              tickLine={false}
                              tick={{ fill: "#64748B", fontSize: 12 }}
                            />
                            <YAxis
                              axisLine={false}
                              tickLine={false}
                              tick={{ fill: "#64748B", fontSize: 12 }}
                            />
                            <Tooltip />
                            <Legend />
                            <Line
                              type="monotone"
                              dataKey="encaissements"
                              name="Encaissements"
                              stroke="#16A34A"
                              strokeWidth={2}
                              dot={{ fill: "#16A34A", strokeWidth: 2 }}
                            />
                            <Line
                              type="monotone"
                              dataKey="decaissements"
                              name="Decaissements"
                              stroke="#DC2626"
                              strokeWidth={2}
                              dot={{ fill: "#DC2626", strokeWidth: 2 }}
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Bank Distribution */}
                  <Card className="border-[#DDE3EF] shadow-sm">
                    <CardHeader>
                      <CardTitle className="text-lg font-semibold text-[#1E293B]">
                        Repartition par Banque
                      </CardTitle>
                      <CardDescription>Part des soldes par etablissement</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {bankDistribution.map((bank, index) => (
                          <div key={bank.name} className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium text-[#1E293B]">{bank.name}</span>
                              <span className="text-sm text-[#64748B]">{bank.value}%</span>
                            </div>
                            <Progress
                              value={bank.value}
                              className="h-2"
                              style={{
                                ["--progress-background" as any]: COLORS[index % COLORS.length],
                              }}
                            />
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* KPIs */}
                  <Card className="border-[#DDE3EF] shadow-sm">
                    <CardHeader>
                      <CardTitle className="text-lg font-semibold text-[#1E293B]">
                        Indicateurs Cles
                      </CardTitle>
                      <CardDescription>Performance du mois</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="rounded-lg border border-[#DDE3EF] p-4">
                          <p className="text-sm text-[#64748B]">Taux de realisation</p>
                          <p className="mt-1 text-2xl font-bold text-[#16A34A]">94.5%</p>
                          <p className="mt-1 text-xs text-[#64748B]">Previsions vs Reel</p>
                        </div>
                        <div className="rounded-lg border border-[#DDE3EF] p-4">
                          <p className="text-sm text-[#64748B]">Cash Conversion</p>
                          <p className="mt-1 text-2xl font-bold text-[#3B6FD4]">28 jours</p>
                          <p className="mt-1 text-xs text-[#64748B]">Cycle de tresorerie</p>
                        </div>
                        <div className="rounded-lg border border-[#DDE3EF] p-4">
                          <p className="text-sm text-[#64748B]">Couverture</p>
                          <p className="mt-1 text-2xl font-bold text-[#1B2E5E]">3.2 mois</p>
                          <p className="mt-1 text-xs text-[#64748B]">De depenses courantes</p>
                        </div>
                        <div className="rounded-lg border border-[#DDE3EF] p-4">
                          <p className="text-sm text-[#64748B]">Cout financier</p>
                          <p className="mt-1 text-2xl font-bold text-[#D97706]">0.8%</p>
                          <p className="mt-1 text-xs text-[#64748B]">Taux moyen</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="templates" className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {reportTemplates.map((template) => {
                    const IconComponent = template.icon
                    return (
                      <Card
                        key={template.id}
                        className="border-[#DDE3EF] shadow-sm hover:border-[#3B6FD4] transition-all cursor-pointer"
                      >
                        <CardContent className="p-5">
                          <div className="flex items-start justify-between">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EEF3FC]">
                              <IconComponent className="h-6 w-6 text-[#3B6FD4]" />
                            </div>
                            <div className="flex items-center gap-2">
                              {template.isFavorite && (
                                <Star className="h-4 w-4 fill-[#D97706] text-[#D97706]" />
                              )}
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="icon" className="h-8 w-8">
                                    <MoreHorizontal className="h-4 w-4 text-[#64748B]" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem>
                                    <Download className="mr-2 h-4 w-4" />
                                    Generer maintenant
                                  </DropdownMenuItem>
                                  <DropdownMenuItem>
                                    <Clock className="mr-2 h-4 w-4" />
                                    Programmer
                                  </DropdownMenuItem>
                                  <DropdownMenuItem>
                                    <Star className="mr-2 h-4 w-4" />
                                    {template.isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
                                  </DropdownMenuItem>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem>
                                    <Eye className="mr-2 h-4 w-4" />
                                    Apercu
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </div>
                          </div>
                          <div className="mt-4">
                            <h3 className="text-base font-semibold text-[#1E293B]">{template.name}</h3>
                            <p className="mt-1 text-sm text-[#64748B]">{template.description}</p>
                          </div>
                          <div className="mt-4 flex items-center justify-between">
                            <Badge variant="outline" className="text-xs border-[#DDE3EF] text-[#64748B]">
                              {template.frequency}
                            </Badge>
                            <span className="text-xs text-[#94A3B8]">
                              Dernier: {template.lastGenerated}
                            </span>
                          </div>
                          <Button className="mt-4 w-full bg-[#1B2E5E] hover:bg-[#2A4580]">
                            <Download className="mr-2 h-4 w-4" />
                            Generer
                          </Button>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              </TabsContent>

              <TabsContent value="history" className="space-y-6">
                <Card className="border-[#DDE3EF] shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-[#1E293B]">
                      Rapports Generes
                    </CardTitle>
                    <CardAction>
                      <div className="flex items-center gap-2">
                        <Select defaultValue="all">
                          <SelectTrigger className="h-9 w-[150px] border-[#DDE3EF]">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">Tous les types</SelectItem>
                            <SelectItem value="tresorerie">Tresorerie</SelectItem>
                            <SelectItem value="flux">Flux</SelectItem>
                            <SelectItem value="bancaire">Bancaire</SelectItem>
                          </SelectContent>
                        </Select>
                        <Button variant="outline" size="sm" className="h-9 border-[#DDE3EF]">
                          <Filter className="mr-2 h-4 w-4" />
                          Filtres
                        </Button>
                      </div>
                    </CardAction>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {generatedReports.map((report) => (
                        <div
                          key={report.id}
                          className="flex items-center justify-between rounded-lg border border-[#DDE3EF] p-4 hover:border-[#3B6FD4] transition-all"
                        >
                          <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#F4F6FB]">
                              {report.format === "PDF" ? (
                                <FileText className="h-6 w-6 text-[#DC2626]" />
                              ) : (
                                <FileSpreadsheet className="h-6 w-6 text-[#16A34A]" />
                              )}
                            </div>
                            <div>
                              <p className="text-sm font-medium text-[#1E293B]">{report.name}</p>
                              <div className="mt-1 flex items-center gap-3 text-xs text-[#64748B]">
                                <span>{report.id}</span>
                                <span>|</span>
                                <span>{report.date} a {report.time}</span>
                                <span>|</span>
                                <span>{report.size}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge
                              variant="outline"
                              className={cn(
                                "text-xs",
                                report.format === "PDF"
                                  ? "border-[#DC2626]/20 bg-[#FEE2E2] text-[#DC2626]"
                                  : "border-[#16A34A]/20 bg-[#DCFCE7] text-[#16A34A]"
                              )}
                            >
                              {report.format}
                            </Badge>
                            <Button variant="outline" size="sm" className="h-8 border-[#DDE3EF]">
                              <Download className="mr-2 h-3 w-3" />
                              Telecharger
                            </Button>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                  <MoreHorizontal className="h-4 w-4 text-[#64748B]" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem>
                                  <Eye className="mr-2 h-4 w-4" />
                                  Apercu
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <Mail className="mr-2 h-4 w-4" />
                                  Envoyer par email
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <Share2 className="mr-2 h-4 w-4" />
                                  Partager
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <Printer className="mr-2 h-4 w-4" />
                                  Imprimer
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="text-[#DC2626]">
                                  <Trash2 className="mr-2 h-4 w-4" />
                                  Supprimer
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </div>
                      ))}
                    </div>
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
