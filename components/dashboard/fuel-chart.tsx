"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

const data = [
  { week: "W1", cost: 2400 },
  { week: "W2", cost: 2100 },
  { week: "W3", cost: 2800 },
  { week: "W4", cost: 2350 },
  { week: "W5", cost: 2600 },
  { week: "W6", cost: 2200 },
  { week: "W7", cost: 2450 },
  { week: "W8", cost: 2300 },
]

export function FuelChart() {
  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold">Fuel Spend Over Time</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[240px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <XAxis
                dataKey="week"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "oklch(0.5 0.02 245)", fontSize: 12 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "oklch(0.5 0.02 245)", fontSize: 12 }}
                tickFormatter={(value) => `$${value}`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid oklch(0.9 0.005 240)",
                  borderRadius: "8px",
                  boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                }}
                formatter={(value) => [`$${value}`, "Fuel Cost"]}
              />
              <Line
                type="monotone"
                dataKey="cost"
                stroke="oklch(0.3 0.08 250)"
                strokeWidth={2}
                dot={{ fill: "oklch(0.3 0.08 250)", strokeWidth: 0, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
