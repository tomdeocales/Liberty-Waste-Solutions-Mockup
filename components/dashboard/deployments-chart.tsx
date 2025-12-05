"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

const data = [
  { day: "Mon", deployments: 12, pickups: 28 },
  { day: "Tue", deployments: 8, pickups: 32 },
  { day: "Wed", deployments: 15, pickups: 25 },
  { day: "Thu", deployments: 10, pickups: 30 },
  { day: "Fri", deployments: 18, pickups: 35 },
  { day: "Sat", deployments: 6, pickups: 15 },
  { day: "Sun", deployments: 3, pickups: 8 },
]

export function DeploymentsChart() {
  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold">Container Deployments vs Pickups</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[240px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "oklch(0.5 0.02 245)", fontSize: 12 }}
              />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "oklch(0.5 0.02 245)", fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid oklch(0.9 0.005 240)",
                  borderRadius: "8px",
                  boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                }}
              />
              <Bar dataKey="deployments" fill="oklch(0.65 0.2 145)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="pickups" fill="oklch(0.3 0.08 250)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 flex items-center justify-center gap-6">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-accent" />
            <span className="text-xs text-muted-foreground">Deployments</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-primary" />
            <span className="text-xs text-muted-foreground">Pickups</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
