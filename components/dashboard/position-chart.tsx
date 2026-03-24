"use client"

import { Card, CardContent, CardHeader, CardTitle, CardAction } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, ReferenceLine } from "recharts"
import { Download, Filter } from "lucide-react"

const data = [
  { date: "01 Jan", reel: 8500000, prevu: 8200000 },
  { date: "05 Jan", reel: 9200000, prevu: 8800000 },
  { date: "10 Jan", reel: 8800000, prevu: 9100000 },
  { date: "15 Jan", reel: 10500000, prevu: 9500000 },
  { date: "20 Jan", reel: 11200000, prevu: 10200000 },
  { date: "25 Jan", reel: 10800000, prevu: 10800000 },
  { date: "30 Jan", reel: 12450000, prevu: 11500000 },
]

const formatValue = (value: number) => {
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(1)}M`
  }
  return `${(value / 1000).toFixed(0)}K`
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
              {formatValue(entry.value)} MAD
            </span>
          </div>
        ))}
      </div>
    )
  }
  return null
}

export function PositionChart() {
  return (
    <Card className="border-[#DDE3EF] shadow-sm">
      <CardHeader className="pb-4">
        <div className="flex flex-col gap-1">
          <CardTitle className="text-lg font-semibold text-[#1E293B]">
            Evolution de la Position de Tresorerie
          </CardTitle>
          <p className="text-sm text-[#64748B]">
            Comparaison position reelle vs previsionnelle
          </p>
        </div>
        <CardAction>
          <div className="flex items-center gap-2">
            <Select defaultValue="30j">
              <SelectTrigger className="h-9 w-[120px] border-[#DDE3EF] bg-white">
                <SelectValue placeholder="Periode" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7j">7 jours</SelectItem>
                <SelectItem value="30j">30 jours</SelectItem>
                <SelectItem value="90j">90 jours</SelectItem>
                <SelectItem value="1an">1 an</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm" className="h-9 border-[#DDE3EF]">
              <Filter className="mr-2 h-4 w-4" />
              Filtres
            </Button>
            <Button variant="outline" size="icon" className="h-9 w-9 border-[#DDE3EF]">
              <Download className="h-4 w-4" />
            </Button>
          </div>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="h-[350px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorReel" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B6FD4" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#3B6FD4" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorPrevu" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#16A34A" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#16A34A" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#DDE3EF" vertical={false} />
              <XAxis
                dataKey="date"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#64748B", fontSize: 12 }}
                dy={10}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#64748B", fontSize: 12 }}
                tickFormatter={formatValue}
                dx={-10}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend
                verticalAlign="top"
                align="right"
                wrapperStyle={{ paddingBottom: 20 }}
                formatter={(value) => (
                  <span className="text-sm text-[#64748B]">{value}</span>
                )}
              />
              <ReferenceLine y={10000000} stroke="#D97706" strokeDasharray="5 5" label={{ value: "Seuil", fill: "#D97706", fontSize: 12 }} />
              <Area
                type="monotone"
                dataKey="reel"
                name="Position Reelle"
                stroke="#3B6FD4"
                strokeWidth={2}
                fill="url(#colorReel)"
              />
              <Area
                type="monotone"
                dataKey="prevu"
                name="Position Prevue"
                stroke="#16A34A"
                strokeWidth={2}
                strokeDasharray="5 5"
                fill="url(#colorPrevu)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
