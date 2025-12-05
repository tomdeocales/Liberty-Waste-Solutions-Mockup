"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const heatmapData = [
  { day: "Mon", weeks: [4, 3, 5, 2] },
  { day: "Tue", weeks: [2, 4, 3, 4] },
  { day: "Wed", weeks: [5, 2, 4, 3] },
  { day: "Thu", weeks: [3, 5, 2, 5] },
  { day: "Fri", weeks: [4, 3, 4, 3] },
]

const getIntensityColor = (value: number) => {
  if (value === 0) return "bg-muted"
  if (value <= 2) return "bg-accent/40"
  if (value <= 3) return "bg-accent/60"
  if (value <= 4) return "bg-accent/80"
  return "bg-accent"
}

export function ServiceFrequencyChart() {
  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold">Service Frequency Heatmap</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="grid grid-cols-[60px_repeat(4,1fr)] gap-2">
            <div className="text-xs text-muted-foreground">Day</div>
            {["Week 1", "Week 2", "Week 3", "Week 4"].map((week) => (
              <div key={week} className="text-center text-xs text-muted-foreground">
                {week}
              </div>
            ))}
          </div>

          {heatmapData.map((row) => (
            <div key={row.day} className="grid grid-cols-[60px_repeat(4,1fr)] gap-2">
              <span className="text-sm text-muted-foreground">{row.day}</span>
              {row.weeks.map((value, i) => (
                <div
                  key={i}
                  className={cn(
                    "flex h-10 items-center justify-center rounded-md text-sm font-medium",
                    getIntensityColor(value),
                    value >= 3 ? "text-white" : "text-foreground",
                  )}
                >
                  {value}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-end gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <div className="h-3 w-3 rounded-sm bg-accent/40" />
            <span>Low (1-2)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-3 w-3 rounded-sm bg-accent/60" />
            <span>Medium (3)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-3 w-3 rounded-sm bg-accent" />
            <span>High (4+)</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
