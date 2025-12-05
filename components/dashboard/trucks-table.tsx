"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"

const trucks = [
  { id: "201", driver: "Mike Johnson", capacity: "12 tons", status: "Active", stops: 8, completed: 5 },
  { id: "334", driver: "Sarah Lewis", capacity: "10 tons", status: "En Route", stops: 6, completed: 3 },
  { id: "182", driver: "Alex Bruno", capacity: "14 tons", status: "Idle", stops: 0, completed: 0 },
  { id: "447", driver: "John Matthews", capacity: "12 tons", status: "Active", stops: 7, completed: 4 },
  { id: "529", driver: "Maria Garcia", capacity: "12 tons", status: "Active", stops: 9, completed: 6 },
]

const statusStyles: Record<string, string> = {
  Active: "bg-accent/10 text-accent border-accent/20",
  "En Route": "bg-primary/10 text-primary border-primary/20",
  Idle: "bg-muted text-muted-foreground border-muted",
}

export function TrucksTable() {
  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-semibold">Fleet Status</CardTitle>
          <Button variant="ghost" size="sm" className="text-xs text-accent">
            View All <ChevronRight className="ml-1 h-3 w-3" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {trucks.map((truck) => (
            <div
              key={truck.id}
              className="flex items-center justify-between rounded-lg border border-border bg-secondary/50 p-3"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary font-bold text-primary-foreground">
                  {truck.id}
                </div>
                <div>
                  <p className="text-sm font-medium">{truck.driver}</p>
                  <p className="text-xs text-muted-foreground">{truck.capacity}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-sm font-medium">
                    {truck.completed}/{truck.stops}
                  </p>
                  <p className="text-xs text-muted-foreground">stops</p>
                </div>
                <Badge variant="outline" className={statusStyles[truck.status]}>
                  {truck.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
