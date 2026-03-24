"use client"

import { Card, CardContent, CardHeader, CardTitle, CardAction } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu"
import { MoreHorizontal, Eye, ArrowRightLeft, History, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface Account {
  id: string
  bank: string
  bankLogo: string
  accountNumber: string
  type: string
  currency: string
  balance: number
  status: "active" | "blocked" | "pending"
}

const accounts: Account[] = [
  {
    id: "1",
    bank: "Attijariwafa Bank",
    bankLogo: "AWB",
    accountNumber: "007 780 0001234567 89",
    type: "Compte Courant",
    currency: "MAD",
    balance: 4250000,
    status: "active",
  },
  {
    id: "2",
    bank: "BMCE Bank",
    bankLogo: "BOA",
    accountNumber: "011 780 0009876543 21",
    type: "Compte Courant",
    currency: "MAD",
    balance: 2150000,
    status: "active",
  },
  {
    id: "3",
    bank: "Banque Populaire",
    bankLogo: "BP",
    accountNumber: "164 780 0005432109 87",
    type: "Compte Epargne",
    currency: "MAD",
    balance: 1920000,
    status: "active",
  },
  {
    id: "4",
    bank: "CIH Bank",
    bankLogo: "CIH",
    accountNumber: "230 780 0001122334 45",
    type: "Compte Courant",
    currency: "EUR",
    balance: 85000,
    status: "pending",
  },
  {
    id: "5",
    bank: "SGMB",
    bankLogo: "SG",
    accountNumber: "022 780 0006655443 32",
    type: "Compte Courant",
    currency: "MAD",
    balance: 0,
    status: "blocked",
  },
]

const formatCurrency = (value: number, currency: string) => {
  return new Intl.NumberFormat("fr-MA", {
    style: "decimal",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value) + " " + currency
}

const statusConfig = {
  active: { label: "Actif", className: "bg-[#DCFCE7] text-[#16A34A] border-[#16A34A]/20" },
  blocked: { label: "Bloque", className: "bg-[#FEE2E2] text-[#DC2626] border-[#DC2626]/20" },
  pending: { label: "En attente", className: "bg-[#FEF3C7] text-[#D97706] border-[#D97706]/20" },
}

export function AccountsTable() {
  return (
    <Card className="border-[#DDE3EF] shadow-sm">
      <CardHeader className="pb-4">
        <div className="flex flex-col gap-1">
          <CardTitle className="text-lg font-semibold text-[#1E293B]">
            Soldes par Compte
          </CardTitle>
          <p className="text-sm text-[#64748B]">
            Vue consolidee de tous vos comptes bancaires
          </p>
        </div>
        <CardAction>
          <Button variant="outline" size="sm" className="h-9 border-[#DDE3EF]">
            Voir tout
            <ChevronRight className="ml-1 h-4 w-4" />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="px-0 pb-0">
        <Table>
          <TableHeader>
            <TableRow className="border-[#DDE3EF] hover:bg-transparent">
              <TableHead className="pl-6 text-xs font-medium text-[#64748B]">BANQUE</TableHead>
              <TableHead className="text-xs font-medium text-[#64748B]">NUMERO DE COMPTE</TableHead>
              <TableHead className="text-xs font-medium text-[#64748B]">TYPE</TableHead>
              <TableHead className="text-xs font-medium text-[#64748B]">STATUT</TableHead>
              <TableHead className="text-right text-xs font-medium text-[#64748B]">SOLDE</TableHead>
              <TableHead className="pr-6 text-right text-xs font-medium text-[#64748B]">ACTIONS</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {accounts.map((account) => (
              <TableRow key={account.id} className="border-[#DDE3EF] hover:bg-[#F4F6FB]/50">
                <TableCell className="pl-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1B2E5E] text-xs font-bold text-white">
                      {account.bankLogo}
                    </div>
                    <span className="font-medium text-[#1E293B]">{account.bank}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <span className="font-mono text-sm text-[#64748B]">{account.accountNumber}</span>
                </TableCell>
                <TableCell>
                  <span className="text-sm text-[#64748B]">{account.type}</span>
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={cn(
                      "text-xs font-medium",
                      statusConfig[account.status].className
                    )}
                  >
                    {statusConfig[account.status].label}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <span className={cn(
                    "font-semibold",
                    account.balance >= 0 ? "text-[#1E293B]" : "text-[#DC2626]"
                  )}>
                    {formatCurrency(account.balance, account.currency)}
                  </span>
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
                      <DropdownMenuItem>
                        <ArrowRightLeft className="mr-2 h-4 w-4" />
                        Initier virement
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <History className="mr-2 h-4 w-4" />
                        Historique
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div className="flex items-center justify-between border-t border-[#DDE3EF] px-6 py-4">
          <span className="text-sm text-[#64748B]">
            Total: <span className="font-semibold text-[#1E293B]">5 comptes</span>
          </span>
          <span className="text-sm text-[#64748B]">
            Solde consolide: <span className="font-bold text-[#1B2E5E]">8 405 000.00 MAD</span>
          </span>
        </div>
      </CardContent>
    </Card>
  )
}
