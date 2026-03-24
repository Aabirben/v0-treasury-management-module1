"use client"

import { Card, CardContent, CardHeader, CardTitle, CardAction } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowUpRight, ArrowDownLeft, Clock, CheckCircle2, XCircle, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface Transaction {
  id: string
  type: "credit" | "debit"
  description: string
  amount: number
  currency: string
  date: string
  time: string
  status: "completed" | "pending" | "failed"
  account: string
}

const transactions: Transaction[] = [
  {
    id: "1",
    type: "credit",
    description: "Virement recu - Client ABC SARL",
    amount: 250000,
    currency: "MAD",
    date: "Aujourd'hui",
    time: "14:32",
    status: "completed",
    account: "Attijariwafa Bank",
  },
  {
    id: "2",
    type: "debit",
    description: "Paiement fournisseur - XYZ Industries",
    amount: 85000,
    currency: "MAD",
    date: "Aujourd'hui",
    time: "11:15",
    status: "completed",
    account: "BMCE Bank",
  },
  {
    id: "3",
    type: "debit",
    description: "Virement interne - Cash Pooling",
    amount: 500000,
    currency: "MAD",
    date: "Hier",
    time: "16:45",
    status: "pending",
    account: "Banque Populaire",
  },
  {
    id: "4",
    type: "credit",
    description: "Encaissement cheque #CH2024-0892",
    amount: 120000,
    currency: "MAD",
    date: "Hier",
    time: "09:20",
    status: "completed",
    account: "Attijariwafa Bank",
  },
  {
    id: "5",
    type: "debit",
    description: "Paiement salaires - Janvier 2024",
    amount: 1250000,
    currency: "MAD",
    date: "22 Jan",
    time: "08:00",
    status: "failed",
    account: "CIH Bank",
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
  completed: { 
    icon: CheckCircle2, 
    className: "text-[#16A34A]",
    bg: "bg-[#DCFCE7]"
  },
  pending: { 
    icon: Clock, 
    className: "text-[#D97706]",
    bg: "bg-[#FEF3C7]"
  },
  failed: { 
    icon: XCircle, 
    className: "text-[#DC2626]",
    bg: "bg-[#FEE2E2]"
  },
}

export function RecentTransactions() {
  return (
    <Card className="border-[#DDE3EF] shadow-sm">
      <CardHeader className="pb-4">
        <div className="flex flex-col gap-1">
          <CardTitle className="text-lg font-semibold text-[#1E293B]">
            Transactions Recentes
          </CardTitle>
          <p className="text-sm text-[#64748B]">
            Dernieres operations sur vos comptes
          </p>
        </div>
        <CardAction>
          <Button variant="outline" size="sm" className="h-9 border-[#DDE3EF]">
            Voir tout
            <ChevronRight className="ml-1 h-4 w-4" />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="px-0">
        <div className="divide-y divide-[#DDE3EF]">
          {transactions.map((transaction) => {
            const StatusIcon = statusConfig[transaction.status].icon
            return (
              <div
                key={transaction.id}
                className="flex items-center gap-4 px-6 py-4 hover:bg-[#F4F6FB]/50 transition-colors cursor-pointer"
              >
                <div className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-xl",
                  transaction.type === "credit" ? "bg-[#DCFCE7]" : "bg-[#FEE2E2]"
                )}>
                  {transaction.type === "credit" ? (
                    <ArrowDownLeft className="h-5 w-5 text-[#16A34A]" />
                  ) : (
                    <ArrowUpRight className="h-5 w-5 text-[#DC2626]" />
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#1E293B] truncate">
                    {transaction.description}
                  </p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs text-[#64748B]">{transaction.account}</span>
                    <span className="text-[#DDE3EF]">|</span>
                    <span className="text-xs text-[#94A3B8]">{transaction.date}, {transaction.time}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className={cn(
                    "flex h-6 w-6 items-center justify-center rounded-full",
                    statusConfig[transaction.status].bg
                  )}>
                    <StatusIcon className={cn("h-3.5 w-3.5", statusConfig[transaction.status].className)} />
                  </div>
                  <span className={cn(
                    "text-sm font-semibold tabular-nums",
                    transaction.type === "credit" ? "text-[#16A34A]" : "text-[#DC2626]"
                  )}>
                    {transaction.type === "credit" ? "+" : "-"}
                    {formatCurrency(transaction.amount, transaction.currency)}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
