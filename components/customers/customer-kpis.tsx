"use client"

import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Minus, Route, DollarSign, Percent } from "lucide-react"
import { cn } from "@/lib/utils"

interface CustomerKpisProps {
  customer: string
}

const customerMetrics: Record<
  string,
  { avgHaulDistance: number; costPerService: number; margin: number; marginChange: number }
> = {
  "Metro Build Co.": { avgHaulDistance: 12.4, costPerService: 185, margin: 32, marginChange: 5 },
  "Summit Apartments": { avgHaulDistance: 8.2, costPerService: 120, margin: 28, marginChange: -2 },
  "Liberty Hardware Supply": { avgHaulDistance: 6.5, costPerService: 95, margin: 35, marginChange: 8 },
  "GreenWorks Landscaping": { avgHaulDistance: 15.8, costPerService: 220, margin: 25, marginChange: 0 },
  "East River Mall": { avgHaulDistance: 9.1, costPerService: 145, margin: 30, marginChange: 3 },
}

export function CustomerKpis({ customer }: CustomerKpisProps) {
  const metrics = customerMetrics[customer] || { avgHaulDistance: 10, costPerService: 150, margin: 30, marginChange: 0 }

  const getTrendIcon = (change: number) => {
    if (change > 0) return <TrendingUp className="h-4 w-4 text-accent" />
    if (change < 0) return <TrendingDown className="h-4 w-4 text-destructive" />
    return <Minus className="h-4 w-4 text-muted-foreground" />
  }

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card className="border-0 shadow-sm">
        <CardContent className="p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Avg Haul Distance</p>
              <p className="mt-1 text-2xl font-bold">{metrics.avgHaulDistance} mi</p>
              <p className="mt-1 text-xs text-muted-foreground">Per service call</p>
            </div>
            <div className="rounded-lg bg-accent/10 p-2.5">
              <Route className="h-5 w-5 text-accent" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-sm">
        <CardContent className="p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Cost per Service</p>
              <p className="mt-1 text-2xl font-bold">${metrics.costPerService}</p>
              <p className="mt-1 text-xs text-muted-foreground">Including labor & fuel</p>
            </div>
            <div className="rounded-lg bg-primary/10 p-2.5">
              <DollarSign className="h-5 w-5 text-primary" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-sm">
        <CardContent className="p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Margin per Customer</p>
              <p className="mt-1 text-2xl font-bold">{metrics.margin}%</p>
              <div className="mt-1 flex items-center gap-1">
                {getTrendIcon(metrics.marginChange)}
                <span
                  className={cn(
                    "text-xs",
                    metrics.marginChange > 0 && "text-accent",
                    metrics.marginChange < 0 && "text-destructive",
                    metrics.marginChange === 0 && "text-muted-foreground",
                  )}
                >
                  {metrics.marginChange > 0 ? "+" : ""}
                  {metrics.marginChange}% vs last month
                </span>
              </div>
            </div>
            <div className="rounded-lg bg-chart-4/10 p-2.5">
              <Percent className="h-5 w-5 text-chart-4" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
