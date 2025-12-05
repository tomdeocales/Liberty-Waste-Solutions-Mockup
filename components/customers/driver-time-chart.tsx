"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts"

export function DriverTimeChart({ customerId }: { customerId: string }) {
  // Generate deterministic random data based on customerId
  const seed = customerId.charCodeAt(customerId.length - 1)
  const driving = 30 + (seed % 30)
  const loading = 15 + (seed % 20)
  const waiting = 10 + (seed % 15)
  const admin = 100 - driving - loading - waiting

  const data = [
    { name: "Driving", value: driving, color: "oklch(0.65 0.2 145)" },
    { name: "Loading", value: loading, color: "oklch(0.7 0.15 200)" },
    { name: "Waiting", value: waiting, color: "oklch(0.8 0.12 85)" },
    { name: "Admin", value: admin, color: "oklch(0.5 0.02 245)" },
  ]

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold">Driver Time Allocation</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-4">
          <div className="h-[180px] w-[180px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={2} dataKey="value">
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-3">
            {data.map((item) => (
              <div key={item.name} className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm text-muted-foreground">{item.name}</span>
                </div>
                <span className="text-sm font-medium">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
