"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, RotateCcw, Package, Clock, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface Alert {
  id: string
  type: "inefficient" | "over-serviced" | "idle"
  title: string
  description: string
  customer?: string
  severity: "high" | "medium" | "low"
}

const alerts: Alert[] = [
  {
    id: "1",
    type: "inefficient",
    title: "Inefficient loop detected",
    description: "Route 201 has a 4.2mi backtrack on Elm St corridor",
    severity: "high",
  },
  {
    id: "2",
    type: "over-serviced",
    title: "Over-serviced customer",
    description: "Summit Apartments serviced 3x this week vs 1x scheduled",
    customer: "Summit Apartments",
    severity: "medium",
  },
  {
    id: "3",
    type: "idle",
    title: "Idle container alert",
    description: "Container CNT-7834 at Riverside Medical unused for 14 days",
    severity: "low",
  },
  {
    id: "4",
    type: "inefficient",
    title: "High wait time detected",
    description: "Tech Park Campus averaging 25min wait vs 10min target",
    severity: "medium",
  },
  {
    id: "5",
    type: "over-serviced",
    title: "Over-serviced customer",
    description: "Metro Build Co. requested 5 extra pickups this month",
    customer: "Metro Build Co.",
    severity: "low",
  },
]

const alertIcons = {
  inefficient: RotateCcw,
  "over-serviced": Clock,
  idle: Package,
}

const severityColors = {
  high: "bg-destructive/10 text-destructive border-destructive/20",
  medium: "bg-chart-4/10 text-chart-4 border-chart-4/20",
  low: "bg-muted text-muted-foreground border-muted",
}

export function AlertsPanel() {
  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-base font-semibold">
            <AlertTriangle className="h-4 w-4 text-chart-4" />
            Operational Alerts
          </CardTitle>
          <Badge variant="outline" className="bg-chart-4/10 text-chart-4 border-chart-4/20">
            {alerts.length} active
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {alerts.map((alert) => {
            const Icon = alertIcons[alert.type]
            return (
              <div
                key={alert.id}
                className={cn(
                  "flex items-start gap-3 rounded-lg border p-3 transition-colors hover:bg-muted/30",
                  "cursor-pointer",
                )}
              >
                <div
                  className={cn(
                    "mt-0.5 rounded-full p-1.5",
                    alert.severity === "high" && "bg-destructive/10",
                    alert.severity === "medium" && "bg-chart-4/10",
                    alert.severity === "low" && "bg-muted",
                  )}
                >
                  <Icon
                    className={cn(
                      "h-4 w-4",
                      alert.severity === "high" && "text-destructive",
                      alert.severity === "medium" && "text-chart-4",
                      alert.severity === "low" && "text-muted-foreground",
                    )}
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-medium">{alert.title}</h4>
                    <Badge variant="outline" className={cn("text-xs", severityColors[alert.severity])}>
                      {alert.severity}
                    </Badge>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{alert.description}</p>
                  {alert.customer && (
                    <Badge variant="outline" className="mt-2 text-xs">
                      {alert.customer}
                    </Badge>
                  )}
                </div>
                <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
              </div>
            )
          })}
        </div>

        <Button variant="outline" className="mt-4 w-full bg-transparent" size="sm">
          View All Alerts
        </Button>
      </CardContent>
    </Card>
  )
}
