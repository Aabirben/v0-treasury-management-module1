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
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import {
  ArrowRightLeft,
  Plus,
  Download,
  Upload,
  Filter,
  Search,
  CheckCircle2,
  Clock,
  XCircle,
  AlertCircle,
  MoreHorizontal,
  Eye,
  Copy,
  Trash2,
  Send,
  FileText,
  Users,
  Building2,
  ArrowRight,
  Calendar,
  Shield,
} from "lucide-react"
import { cn } from "@/lib/utils"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"

// Virements data
const virements = [
  {
    id: "VIR-2024-0125",
    type: "unitaire",
    date: "24/01/2024",
    emetteur: {
      bank: "Attijariwafa Bank",
      account: "007 780 0001234567 89",
    },
    beneficiaire: {
      name: "XYZ Industries SARL",
      bank: "BMCE Bank",
      account: "011 780 0009876543 21",
    },
    amount: 285000,
    currency: "MAD",
    motif: "Paiement facture FV-2024-0089",
    status: "pending",
    validations: { current: 1, required: 2 },
    createdBy: "Jean Dupont",
    createdAt: "24/01/2024 09:15",
  },
  {
    id: "VIR-2024-0124",
    type: "unitaire",
    date: "24/01/2024",
    emetteur: {
      bank: "Attijariwafa Bank",
      account: "007 780 0001234567 89",
    },
    beneficiaire: {
      name: "ABC Consulting",
      bank: "CIH Bank",
      account: "230 780 0001122334 45",
    },
    amount: 75000,
    currency: "MAD",
    motif: "Honoraires conseil Q4 2023",
    status: "validated",
    validations: { current: 2, required: 2 },
    createdBy: "Marie Martin",
    createdAt: "23/01/2024 14:30",
  },
  {
    id: "VIR-2024-0123",
    type: "masse",
    date: "23/01/2024",
    emetteur: {
      bank: "Attijariwafa Bank",
      account: "007 780 0001234567 89",
    },
    beneficiaire: {
      name: "Salaires Janvier 2024",
      bank: "Multiple",
      account: "125 beneficiaires",
    },
    amount: 1250000,
    currency: "MAD",
    motif: "Paie mensuelle",
    status: "executed",
    validations: { current: 2, required: 2 },
    createdBy: "Jean Dupont",
    createdAt: "22/01/2024 08:00",
  },
  {
    id: "VIR-2024-0122",
    type: "unitaire",
    date: "22/01/2024",
    emetteur: {
      bank: "BMCE Bank",
      account: "011 780 0009876543 21",
    },
    beneficiaire: {
      name: "Fournisseur DEF",
      bank: "Banque Populaire",
      account: "164 780 0005432109 87",
    },
    amount: 450000,
    currency: "MAD",
    motif: "Commande materiel",
    status: "rejected",
    validations: { current: 0, required: 2 },
    createdBy: "Pierre Durand",
    createdAt: "21/01/2024 16:45",
    rejectReason: "Budget insuffisant",
  },
  {
    id: "VIR-2024-0121",
    type: "international",
    date: "20/01/2024",
    emetteur: {
      bank: "Attijariwafa Bank",
      account: "007 780 0001234567 89",
    },
    beneficiaire: {
      name: "Global Tech Ltd",
      bank: "HSBC UK",
      account: "GB82 WEST 1234 5698 7654 32",
    },
    amount: 15000,
    currency: "EUR",
    motif: "License software annuelle",
    status: "executed",
    validations: { current: 2, required: 2 },
    createdBy: "Marie Martin",
    createdAt: "19/01/2024 11:20",
  },
]

// Pending validations
const pendingValidations = [
  {
    id: "VIR-2024-0125",
    beneficiaire: "XYZ Industries SARL",
    amount: 285000,
    currency: "MAD",
    createdBy: "Jean Dupont",
    date: "24/01/2024",
  },
  {
    id: "VIR-2024-0126",
    beneficiaire: "ABC Logistics",
    amount: 120000,
    currency: "MAD",
    createdBy: "Pierre Durand",
    date: "24/01/2024",
  },
  {
    id: "VIR-2024-0127",
    beneficiaire: "Tech Solutions",
    amount: 95000,
    currency: "MAD",
    createdBy: "Marie Martin",
    date: "24/01/2024",
  },
]

const formatCurrency = (value: number, currency: string = "MAD") => {
  return new Intl.NumberFormat("fr-MA", {
    style: "decimal",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value) + " " + currency
}

const statusConfig = {
  draft: { 
    label: "Brouillon", 
    icon: FileText,
    className: "bg-[#F1F5F9] text-[#64748B] border-[#64748B]/20" 
  },
  pending: { 
    label: "En attente", 
    icon: Clock,
    className: "bg-[#FEF3C7] text-[#D97706] border-[#D97706]/20" 
  },
  validated: { 
    label: "Valide", 
    icon: Shield,
    className: "bg-[#EEF3FC] text-[#3B6FD4] border-[#3B6FD4]/20" 
  },
  executed: { 
    label: "Execute", 
    icon: CheckCircle2,
    className: "bg-[#DCFCE7] text-[#16A34A] border-[#16A34A]/20" 
  },
  rejected: { 
    label: "Rejete", 
    icon: XCircle,
    className: "bg-[#FEE2E2] text-[#DC2626] border-[#DC2626]/20" 
  },
}

const typeConfig = {
  unitaire: { label: "Unitaire", className: "bg-[#EEF3FC] text-[#3B6FD4]" },
  masse: { label: "Masse", className: "bg-[#F5F3FF] text-[#7C3AED]" },
  international: { label: "International", className: "bg-[#FEF3C7] text-[#D97706]" },
}

export default function VirementsPage() {
  const [isNewTransferOpen, setIsNewTransferOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedVirements, setSelectedVirements] = useState<string[]>([])

  // Stats
  const totalPending = virements.filter(v => v.status === "pending").length
  const totalValidated = virements.filter(v => v.status === "validated").length
  const totalExecuted = virements.filter(v => v.status === "executed").length
  const totalAmount = virements
    .filter(v => v.status === "executed")
    .reduce((sum, v) => sum + (v.currency === "EUR" ? v.amount * 11 : v.amount), 0)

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
                  Virements
                </h1>
                <p className="mt-1 text-sm text-[#64748B]">
                  Gestion et suivi des ordres de virement
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline" className="h-9 border-[#DDE3EF] bg-white">
                  <Upload className="mr-2 h-4 w-4" />
                  Importer
                </Button>
                <Dialog open={isNewTransferOpen} onOpenChange={setIsNewTransferOpen}>
                  <DialogTrigger asChild>
                    <Button className="h-9 bg-[#1B2E5E] hover:bg-[#2A4580]">
                      <Plus className="mr-2 h-4 w-4" />
                      Nouveau virement
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[600px]">
                    <DialogHeader>
                      <DialogTitle>Nouveau virement</DialogTitle>
                      <DialogDescription>
                        Initiez un nouveau virement bancaire
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid gap-2">
                        <Label>Type de virement</Label>
                        <Select defaultValue="unitaire">
                          <SelectTrigger className="border-[#DDE3EF]">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="unitaire">Virement unitaire</SelectItem>
                            <SelectItem value="masse">Virement de masse</SelectItem>
                            <SelectItem value="international">Virement international</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="rounded-lg border border-[#DDE3EF] p-4">
                        <h4 className="mb-3 text-sm font-medium text-[#1E293B]">Compte emetteur</h4>
                        <Select>
                          <SelectTrigger className="border-[#DDE3EF]">
                            <SelectValue placeholder="Selectionner le compte" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="awb">Attijariwafa Bank - 007 780 0001234567 89</SelectItem>
                            <SelectItem value="bmce">BMCE Bank - 011 780 0009876543 21</SelectItem>
                            <SelectItem value="bp">Banque Populaire - 164 780 0005432109 87</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="rounded-lg border border-[#DDE3EF] p-4">
                        <h4 className="mb-3 text-sm font-medium text-[#1E293B]">Beneficiaire</h4>
                        <div className="space-y-3">
                          <div className="grid gap-2">
                            <Label className="text-xs">Nom / Raison sociale</Label>
                            <Input placeholder="Nom du beneficiaire" className="border-[#DDE3EF]" />
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                            <div className="grid gap-2">
                              <Label className="text-xs">Banque</Label>
                              <Input placeholder="Nom de la banque" className="border-[#DDE3EF]" />
                            </div>
                            <div className="grid gap-2">
                              <Label className="text-xs">RIB / IBAN</Label>
                              <Input placeholder="Numero de compte" className="border-[#DDE3EF]" />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="grid gap-2">
                          <Label>Montant</Label>
                          <Input type="number" placeholder="0.00" className="border-[#DDE3EF]" />
                        </div>
                        <div className="grid gap-2">
                          <Label>Devise</Label>
                          <Select defaultValue="MAD">
                            <SelectTrigger className="border-[#DDE3EF]">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="MAD">MAD</SelectItem>
                              <SelectItem value="EUR">EUR</SelectItem>
                              <SelectItem value="USD">USD</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="grid gap-2">
                        <Label>Motif</Label>
                        <Textarea placeholder="Motif du virement..." className="border-[#DDE3EF]" />
                      </div>

                      <div className="grid gap-2">
                        <Label>Date d'execution</Label>
                        <Select defaultValue="immediate">
                          <SelectTrigger className="border-[#DDE3EF]">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="immediate">Immediate</SelectItem>
                            <SelectItem value="scheduled">Programmee</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setIsNewTransferOpen(false)}>
                        Annuler
                      </Button>
                      <Button variant="outline" className="border-[#DDE3EF]">
                        Enregistrer brouillon
                      </Button>
                      <Button className="bg-[#1B2E5E] hover:bg-[#2A4580]" onClick={() => setIsNewTransferOpen(false)}>
                        <Send className="mr-2 h-4 w-4" />
                        Soumettre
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
                      <p className="text-sm text-[#64748B]">En Attente</p>
                      <p className="mt-1 text-2xl font-bold text-[#D97706]">{totalPending}</p>
                      <p className="mt-1 text-xs text-[#64748B]">Virements a valider</p>
                    </div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FEF3C7]">
                      <Clock className="h-6 w-6 text-[#D97706]" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-[#DDE3EF] shadow-sm">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-[#64748B]">Valides</p>
                      <p className="mt-1 text-2xl font-bold text-[#3B6FD4]">{totalValidated}</p>
                      <p className="mt-1 text-xs text-[#64748B]">Prets a executer</p>
                    </div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EEF3FC]">
                      <Shield className="h-6 w-6 text-[#3B6FD4]" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-[#DDE3EF] shadow-sm">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-[#64748B]">Executes</p>
                      <p className="mt-1 text-2xl font-bold text-[#16A34A]">{totalExecuted}</p>
                      <p className="mt-1 text-xs text-[#64748B]">Ce mois-ci</p>
                    </div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#DCFCE7]">
                      <CheckCircle2 className="h-6 w-6 text-[#16A34A]" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-[#DDE3EF] shadow-sm">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-[#64748B]">Montant Total</p>
                      <p className="mt-1 text-2xl font-bold text-[#1B2E5E]">{formatCurrency(totalAmount)}</p>
                      <p className="mt-1 text-xs text-[#64748B]">Executes ce mois</p>
                    </div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EEF3FC]">
                      <ArrowRightLeft className="h-6 w-6 text-[#3B6FD4]" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {/* Main Content - 2/3 */}
              <div className="lg:col-span-2 space-y-6">
                <Card className="border-[#DDE3EF] shadow-sm">
                  <CardHeader className="pb-4">
                    <CardTitle className="text-lg font-semibold text-[#1E293B]">
                      Liste des Virements
                    </CardTitle>
                    <CardAction>
                      <div className="flex items-center gap-2">
                        <div className="relative">
                          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
                          <Input
                            type="text"
                            placeholder="Rechercher..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="h-9 w-[200px] border-[#DDE3EF] pl-9"
                          />
                        </div>
                        <Select defaultValue="all">
                          <SelectTrigger className="h-9 w-[130px] border-[#DDE3EF]">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">Tous</SelectItem>
                            <SelectItem value="pending">En attente</SelectItem>
                            <SelectItem value="validated">Valides</SelectItem>
                            <SelectItem value="executed">Executes</SelectItem>
                            <SelectItem value="rejected">Rejetes</SelectItem>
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
                          <TableHead className="pl-6 w-10">
                            <Checkbox />
                          </TableHead>
                          <TableHead className="text-xs font-medium text-[#64748B]">REFERENCE</TableHead>
                          <TableHead className="text-xs font-medium text-[#64748B]">BENEFICIAIRE</TableHead>
                          <TableHead className="text-right text-xs font-medium text-[#64748B]">MONTANT</TableHead>
                          <TableHead className="text-xs font-medium text-[#64748B]">VALIDATION</TableHead>
                          <TableHead className="text-xs font-medium text-[#64748B]">STATUT</TableHead>
                          <TableHead className="pr-6 text-right text-xs font-medium text-[#64748B]">ACTIONS</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {virements.map((virement) => {
                          const StatusIcon = statusConfig[virement.status].icon
                          return (
                            <TableRow key={virement.id} className="border-[#DDE3EF] hover:bg-[#F4F6FB]/50">
                              <TableCell className="pl-6">
                                <Checkbox />
                              </TableCell>
                              <TableCell>
                                <div>
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm font-medium text-[#1E293B]">{virement.id}</span>
                                    <Badge className={cn("text-[10px]", typeConfig[virement.type].className)}>
                                      {typeConfig[virement.type].label}
                                    </Badge>
                                  </div>
                                  <p className="mt-0.5 text-xs text-[#64748B]">{virement.date}</p>
                                </div>
                              </TableCell>
                              <TableCell>
                                <div>
                                  <p className="text-sm font-medium text-[#1E293B]">{virement.beneficiaire.name}</p>
                                  <p className="text-xs text-[#64748B]">{virement.beneficiaire.bank}</p>
                                </div>
                              </TableCell>
                              <TableCell className="text-right">
                                <span className="font-semibold text-[#1E293B]">
                                  {formatCurrency(virement.amount, virement.currency)}
                                </span>
                              </TableCell>
                              <TableCell>
                                <div className="flex items-center gap-2">
                                  <Progress 
                                    value={(virement.validations.current / virement.validations.required) * 100} 
                                    className="h-2 w-16"
                                  />
                                  <span className="text-xs text-[#64748B]">
                                    {virement.validations.current}/{virement.validations.required}
                                  </span>
                                </div>
                              </TableCell>
                              <TableCell>
                                <Badge
                                  variant="outline"
                                  className={cn("text-xs", statusConfig[virement.status].className)}
                                >
                                  <StatusIcon className="mr-1 h-3 w-3" />
                                  {statusConfig[virement.status].label}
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
                                      <Eye className="mr-2 h-4 w-4" />
                                      Voir details
                                    </DropdownMenuItem>
                                    {virement.status === "pending" && (
                                      <DropdownMenuItem className="text-[#16A34A]">
                                        <CheckCircle2 className="mr-2 h-4 w-4" />
                                        Valider
                                      </DropdownMenuItem>
                                    )}
                                    <DropdownMenuItem>
                                      <Copy className="mr-2 h-4 w-4" />
                                      Dupliquer
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    {virement.status === "draft" && (
                                      <DropdownMenuItem className="text-[#DC2626]">
                                        <Trash2 className="mr-2 h-4 w-4" />
                                        Supprimer
                                      </DropdownMenuItem>
                                    )}
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </TableCell>
                            </TableRow>
                          )
                        })}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar - 1/3 */}
              <div className="space-y-6">
                {/* Pending Validations */}
                <Card className="border-[#DDE3EF] shadow-sm">
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="h-5 w-5 text-[#D97706]" />
                      <CardTitle className="text-lg font-semibold text-[#1E293B]">
                        A Valider
                      </CardTitle>
                      <Badge className="bg-[#D97706] text-white text-xs h-5 px-1.5">
                        {pendingValidations.length}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {pendingValidations.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-lg border border-[#DDE3EF] p-3 hover:border-[#3B6FD4] transition-colors cursor-pointer"
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="text-sm font-medium text-[#1E293B]">{item.beneficiaire}</p>
                            <p className="text-xs text-[#64748B]">{item.id}</p>
                          </div>
                          <span className="text-sm font-semibold text-[#1E293B]">
                            {formatCurrency(item.amount, item.currency)}
                          </span>
                        </div>
                        <div className="mt-2 flex items-center justify-between">
                          <span className="text-xs text-[#64748B]">Par {item.createdBy}</span>
                          <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm" className="h-7 text-xs border-[#DC2626] text-[#DC2626] hover:bg-[#FEE2E2]">
                              Rejeter
                            </Button>
                            <Button size="sm" className="h-7 text-xs bg-[#16A34A] hover:bg-[#16A34A]/90">
                              Valider
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Quick Stats */}
                <Card className="border-[#DDE3EF] shadow-sm">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg font-semibold text-[#1E293B]">
                      Statistiques
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-[#64748B]">Virements ce mois</span>
                      <span className="text-sm font-semibold text-[#1E293B]">24</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-[#64748B]">Taux de validation</span>
                      <span className="text-sm font-semibold text-[#16A34A]">95.8%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-[#64748B]">Delai moyen</span>
                      <span className="text-sm font-semibold text-[#1E293B]">2.3h</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-[#64748B]">Virements rejetes</span>
                      <span className="text-sm font-semibold text-[#DC2626]">1</span>
                    </div>
                  </CardContent>
                </Card>

                {/* Recent Beneficiaries */}
                <Card className="border-[#DDE3EF] shadow-sm">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg font-semibold text-[#1E293B]">
                      Beneficiaires Recents
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {[
                      { name: "XYZ Industries SARL", bank: "BMCE Bank" },
                      { name: "ABC Consulting", bank: "CIH Bank" },
                      { name: "Global Tech Ltd", bank: "HSBC UK" },
                    ].map((benef, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 rounded-lg border border-[#DDE3EF] p-3 hover:border-[#3B6FD4] transition-colors cursor-pointer"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F4F6FB]">
                          <Users className="h-5 w-5 text-[#64748B]" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-[#1E293B]">{benef.name}</p>
                          <p className="text-xs text-[#64748B]">{benef.bank}</p>
                        </div>
                        <ArrowRight className="h-4 w-4 text-[#94A3B8]" />
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
