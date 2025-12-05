"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

const data = [
  { month: "Jan", efficiency: 72 },
  { month: "Feb", efficiency: 75 },
  { month: "Mar", efficiency: 78 },
  { month: "Apr", efficiency: 74 },
  { month: "May", efficiency: 82 },
  { month: "Jun", efficiency: 85 },
  { month: "Jul", efficiency: 88 },
  { month: "Aug", efficiency: 86 },
  { month: "Sep", efficiency: 89 },
  { month: "Oct", efficiency: 91 },
  { month: "Nov", efficiency: 93 },
  { month: "Dec", efficiency: 95 },
]

export function EfficiencyChart() {
  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold">Route Efficiency Trend</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[240px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="efficiencyGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="oklch(0.65 0.2 145)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="oklch(0.65 0.2 145)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "oklch(0.5 0.02 245)", fontSize: 12 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "oklch(0.5 0.02 245)", fontSize: 12 }}
                domain={[60, 100]}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid oklch(0.9 0.005 240)",
                  borderRadius: "8px",
                  boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                }}
              />
              <Area
                type="monotone"
                dataKey="efficiency"
                stroke="oklch(0.65 0.2 145)"
                strokeWidth={2}
                fill="url(#efficiencyGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
