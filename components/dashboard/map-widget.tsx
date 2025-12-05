"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Truck, MapPin } from "lucide-react"

const trucks = [
  { id: "201", driver: "Mike Johnson", status: "Active", x: 25, y: 30 },
  { id: "334", driver: "Sarah Lewis", status: "En Route", x: 65, y: 45 },
  { id: "182", driver: "Alex Bruno", status: "Idle", x: 40, y: 70 },
  { id: "447", driver: "John Matthews", status: "Active", x: 80, y: 25 },
]

const servicePoints = [
  { name: "Metro Build Co.", x: 30, y: 40 },
  { name: "Summit Apartments", x: 55, y: 35 },
  { name: "Liberty Hardware", x: 70, y: 60 },
  { name: "GreenWorks", x: 45, y: 55 },
  { name: "East River Mall", x: 85, y: 50 },
]

export function MapWidget() {
  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-semibold">Live Fleet Map</CardTitle>
          <Badge variant="outline" className="text-xs">
            Live
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="relative h-[280px] overflow-hidden rounded-lg bg-secondary">
          {/* Grid lines to simulate map */}
          <svg className="absolute inset-0 h-full w-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="oklch(0.85 0.005 240)" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
            {/* Simulated roads */}
            <line x1="10%" y1="50%" x2="90%" y2="50%" stroke="oklch(0.8 0.005 240)" strokeWidth="3" />
            <line x1="50%" y1="10%" x2="50%" y2="90%" stroke="oklch(0.8 0.005 240)" strokeWidth="3" />
            <line x1="20%" y1="20%" x2="80%" y2="80%" stroke="oklch(0.85 0.005 240)" strokeWidth="2" />
          </svg>

          {/* Service points */}
          {servicePoints.map((point, i) => (
            <div
              key={i}
              className="group absolute"
              style={{ left: `${point.x}%`, top: `${point.y}%`, transform: "translate(-50%, -50%)" }}
            >
              <MapPin className="h-5 w-5 text-primary" />
              <div className="absolute left-1/2 top-full mt-1 hidden -translate-x-1/2 whitespace-nowrap rounded bg-primary px-2 py-1 text-xs text-primary-foreground group-hover:block">
                {point.name}
              </div>
            </div>
          ))}

          {/* Trucks */}
          {trucks.map((truck) => (
            <div
              key={truck.id}
              className="group absolute"
              style={{ left: `${truck.x}%`, top: `${truck.y}%`, transform: "translate(-50%, -50%)" }}
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent shadow-lg">
                <Truck className="h-4 w-4 text-accent-foreground" />
              </div>
              <div className="absolute left-1/2 top-full mt-1 hidden -translate-x-1/2 whitespace-nowrap rounded bg-foreground px-2 py-1 text-xs text-background group-hover:block">
                Truck {truck.id} • {truck.driver}
              </div>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <div className="h-3 w-3 rounded-full bg-accent" />
              <span>Trucks</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="h-3 w-3 text-primary" />
              <span>Service Points</span>
            </div>
          </div>
          <span>4 active trucks</span>
        </div>
      </CardContent>
    </Card>
  )
}
