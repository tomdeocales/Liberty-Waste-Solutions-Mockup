"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

export function MarginDistributionChart({ customerId }: { customerId: string }) {
  // Generate deterministic random data based on customerId
  const seed = customerId.charCodeAt(customerId.length - 1)
  const data = [
    { range: "0-20%", count: (seed % 5) + 1 },
    { range: "20-30%", count: (seed % 8) + 2 },
    { range: "30-40%", count: (seed % 12) + 4 },
    { range: "40-50%", count: (seed % 7) + 3 },
    { range: "50%+", count: (seed % 4) + 1 },
  ]

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold">Margin Distribution</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
              <XAxis
                dataKey="range"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "oklch(0.5 0.02 245)", fontSize: 11 }}
              />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "oklch(0.5 0.02 245)", fontSize: 11 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid oklch(0.9 0.005 240)",
                  borderRadius: "8px",
                  boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                }}
                formatter={(value) => [`${value} customers`, "Count"]}
              />
              <Bar dataKey="count" fill="oklch(0.65 0.2 145)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
