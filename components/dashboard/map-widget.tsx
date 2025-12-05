"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Truck, MapPin } from "lucide-react"

const trucks = [
  { id: "201", driver: "Mike Johnson", status: "Active", x: 25, y: 30 },
  { id: "334", driver: "Sarah Lewis", status: "En Route", x: 65, y: 45 },
  { id: "182", driver: "Alex Bruno", status: "Idle", x: 40, y: 70 },
  { id: "447", driver: "John Matthews", status: "Active", x: 80, y: 25 },
  { id: "529", driver: "Maria Garcia", status: "Active", x: 55, y: 65 },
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
        <div className="relative h-[360px] overflow-hidden rounded-lg bg-secondary">
          {/* Realistic City Map */}
          <svg className="absolute inset-0 h-full w-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              {/* Subtle texture pattern for map background */}
              <pattern id="dashMapTexture" width="100" height="100" patternUnits="userSpaceOnUse">
                <rect width="100" height="100" fill="oklch(0.96 0.005 240)" />
                <circle cx="10" cy="10" r="0.5" fill="oklch(0.92 0.005 240)" opacity="0.3" />
                <circle cx="50" cy="50" r="0.5" fill="oklch(0.92 0.005 240)" opacity="0.3" />
                <circle cx="90" cy="90" r="0.5" fill="oklch(0.92 0.005 240)" opacity="0.3" />
              </pattern>

              {/* Park pattern */}
              <pattern id="dashParkPattern" width="8" height="8" patternUnits="userSpaceOnUse">
                <rect width="8" height="8" fill="oklch(0.85 0.08 140)" />
                <circle cx="2" cy="2" r="0.8" fill="oklch(0.75 0.12 140)" opacity="0.4" />
                <circle cx="6" cy="6" r="0.8" fill="oklch(0.75 0.12 140)" opacity="0.4" />
              </pattern>
            </defs>

            {/* Base map texture */}
            <rect width="100%" height="100%" fill="url(#dashMapTexture)" />

            {/* Water feature - River */}
            <path
              d="M 0 75 Q 20 78, 40 75 T 80 73 L 100 72 L 100 85 Q 80 87, 60 85 T 20 88 L 0 90 Z"
              fill="oklch(0.75 0.08 220)"
              opacity="0.3"
            />

            {/* Parks */}
            <rect x="15%" y="15%" width="12%" height="10%" rx="2" fill="url(#dashParkPattern)" opacity="0.6" />
            <ellipse cx="75%" cy="55%" rx="8%" ry="6%" fill="url(#dashParkPattern)" opacity="0.6" />

            {/* Neighborhood zones */}
            <rect x="5%" y="5%" width="35%" height="30%" fill="oklch(0.88 0.01 250)" opacity="0.2" rx="3" />
            <rect x="60%" y="10%" width="35%" height="25%" fill="oklch(0.88 0.01 30)" opacity="0.2" rx="3" />
            <rect x="10%" y="60%" width="40%" height="25%" fill="oklch(0.88 0.01 140)" opacity="0.15" rx="3" />

            {/* Major highways - thicker roads */}
            <line x1="0%" y1="40%" x2="100%" y2="40%" stroke="oklch(0.7 0.005 240)" strokeWidth="5" opacity="0.8" />
            <line x1="50%" y1="0%" x2="50%" y2="100%" stroke="oklch(0.7 0.005 240)" strokeWidth="5" opacity="0.8" />

            {/* Secondary roads */}
            <line x1="0%" y1="25%" x2="100%" y2="25%" stroke="oklch(0.78 0.005 240)" strokeWidth="3.5" opacity="0.7" />
            <line x1="0%" y1="60%" x2="100%" y2="60%" stroke="oklch(0.78 0.005 240)" strokeWidth="3.5" opacity="0.7" />
            <line x1="25%" y1="0%" x2="25%" y2="100%" stroke="oklch(0.78 0.005 240)" strokeWidth="3.5" opacity="0.7" />
            <line x1="75%" y1="0%" x2="75%" y2="100%" stroke="oklch(0.78 0.005 240)" strokeWidth="3.5" opacity="0.7" />

            {/* Smaller streets - denser grid */}
            <line x1="0%" y1="50%" x2="100%" y2="50%" stroke="oklch(0.82 0.005 240)" strokeWidth="2" opacity="0.6" />
            <line x1="0%" y1="70%" x2="100%" y2="70%" stroke="oklch(0.82 0.005 240)" strokeWidth="2" opacity="0.6" />
            <line x1="0%" y1="80%" x2="100%" y2="80%" stroke="oklch(0.82 0.005 240)" strokeWidth="1.5" opacity="0.5" />
            <line x1="0%" y1="35%" x2="100%" y2="35%" stroke="oklch(0.82 0.005 240)" strokeWidth="1.5" opacity="0.5" />
            <line x1="0%" y1="55%" x2="100%" y2="55%" stroke="oklch(0.82 0.005 240)" strokeWidth="1.5" opacity="0.5" />
            <line x1="35%" y1="0%" x2="35%" y2="100%" stroke="oklch(0.82 0.005 240)" strokeWidth="2" opacity="0.6" />
            <line x1="65%" y1="0%" x2="65%" y2="100%" stroke="oklch(0.82 0.005 240)" strokeWidth="2" opacity="0.6" />
            <line x1="85%" y1="0%" x2="85%" y2="100%" stroke="oklch(0.82 0.005 240)" strokeWidth="2" opacity="0.6" />
            <line x1="15%" y1="0%" x2="15%" y2="100%" stroke="oklch(0.82 0.005 240)" strokeWidth="1.5" opacity="0.5" />
            <line x1="40%" y1="0%" x2="40%" y2="100%" stroke="oklch(0.82 0.005 240)" strokeWidth="1.5" opacity="0.5" />
            <line x1="60%" y1="0%" x2="60%" y2="100%" stroke="oklch(0.82 0.005 240)" strokeWidth="1.5" opacity="0.5" />
            <line x1="90%" y1="0%" x2="90%" y2="100%" stroke="oklch(0.82 0.005 240)" strokeWidth="1.5" opacity="0.5" />

            {/* Building blocks */}
            <rect x="8%" y="8%" width="3%" height="2%" fill="oklch(0.8 0.005 240)" opacity="0.25" />
            <rect x="12%" y="8%" width="2.5%" height="2.5%" fill="oklch(0.8 0.005 240)" opacity="0.25" />
            <rect x="70%" y="15%" width="4%" height="3%" fill="oklch(0.75 0.005 240)" opacity="0.2" />
            <rect x="75%" y="15%" width="3.5%" height="2.5%" fill="oklch(0.75 0.005 240)" opacity="0.2" />
          </svg>

          {/* Service points */}
          {servicePoints.map((point, i) => (
            <div
              key={i}
              className="group absolute"
              style={{ left: `${point.x}%`, top: `${point.y}%`, transform: "translate(-50%, -50%)" }}
            >
              <div className="relative cursor-pointer transition-transform hover:scale-110">
                <MapPin className="h-5 w-5 text-primary drop-shadow-md" />
                {/* Pulse ring for active service points */}
                <div className="absolute inset-0 animate-ping">
                  <MapPin className="h-5 w-5 text-primary opacity-20" />
                </div>
              </div>
              {/* Always visible label */}
              <div className="absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded-md bg-card/95 border border-border shadow-sm px-2 py-0.5 text-[10px] font-medium backdrop-blur-sm pointer-events-none">
                {point.name}
              </div>
            </div>
          ))}

          {/* Trucks with enhanced styling */}
          {trucks.map((truck) => (
            <div
              key={truck.id}
              className="group absolute cursor-pointer transition-all hover:scale-110 hover:z-10"
              style={{ left: `${truck.x}%`, top: `${truck.y}%`, transform: "translate(-50%, -50%)" }}
            >
              <div className="relative">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent shadow-lg ring-2 ring-accent/20">
                  <Truck className="h-4 w-4 text-accent-foreground" />
                </div>
                {/* Active indicator for moving trucks */}
                {truck.status === "Active" && (
                  <div className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-green-500 ring-2 ring-background animate-pulse" />
                )}
              </div>
              <div className="absolute left-1/2 top-full mt-2 hidden -translate-x-1/2 whitespace-nowrap rounded-lg bg-card border shadow-xl px-3 py-2 text-xs group-hover:block z-20">
                <p className="font-semibold">Truck {truck.id}</p>
                <p className="text-muted-foreground">{truck.driver}</p>
                <p className="text-xs text-accent mt-0.5">{truck.status}</p>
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
          <span>5 active trucks</span>
        </div>
      </CardContent>
    </Card>
  )
}
