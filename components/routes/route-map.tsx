"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Truck, AlertTriangle, ZoomIn, ZoomOut, Maximize2 } from "lucide-react"
import { cn } from "@/lib/utils"
import type { StopData } from "@/lib/mock-data"

interface RouteMapProps {
  selectedTruck: string | null
  stops: StopData[]
  onStopSelect: (stopId: string) => void
  onTrafficWarningClick?: () => void
}

const statusColors = {
  pending: "bg-muted text-muted-foreground",
  "in-progress": "bg-primary text-primary-foreground animate-pulse",
  completed: "bg-accent text-accent-foreground",
  skipped: "bg-destructive text-destructive-foreground",
}

export function RouteMap({ selectedTruck, stops, onStopSelect, onTrafficWarningClick }: RouteMapProps) {
  const [hoveredStop, setHoveredStop] = useState<string | null>(null)
  const [zoom, setZoom] = useState(1)

  return (
    <Card className="h-full border-0 shadow-sm">
      <CardContent className="h-full p-4">
        <div className="relative h-full min-h-[500px] overflow-hidden rounded-lg bg-secondary">
          {/* Zoom controls */}
          <div className="absolute top-4 left-4 z-20 flex flex-col gap-1">
            <Button
              size="icon"
              variant="secondary"
              className="h-8 w-8"
              onClick={() => setZoom((z) => Math.min(z + 0.2, 2))}
            >
              <ZoomIn className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="secondary"
              className="h-8 w-8"
              onClick={() => setZoom((z) => Math.max(z - 0.2, 0.6))}
            >
              <ZoomOut className="h-4 w-4" />
            </Button>
            <Button size="icon" variant="secondary" className="h-8 w-8" onClick={() => setZoom(1)}>
              <Maximize2 className="h-4 w-4" />
            </Button>
          </div>

          {/* Map content with zoom */}
          <div
            className="absolute inset-0 transition-transform duration-300"
            style={{ transform: `scale(${zoom})`, transformOrigin: "center" }}
          >
            {/* Grid lines to simulate map */}
            <svg className="absolute inset-0 h-full w-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="routeGrid" width="50" height="50" patternUnits="userSpaceOnUse">
                  <path d="M 50 0 L 0 0 0 50" fill="none" stroke="oklch(0.85 0.005 240)" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#routeGrid)" />

              {/* Main roads */}
              <line x1="5%" y1="40%" x2="95%" y2="40%" stroke="oklch(0.75 0.005 240)" strokeWidth="4" />
              <line x1="5%" y1="70%" x2="95%" y2="70%" stroke="oklch(0.75 0.005 240)" strokeWidth="4" />
              <line x1="30%" y1="5%" x2="30%" y2="95%" stroke="oklch(0.75 0.005 240)" strokeWidth="4" />
              <line x1="70%" y1="5%" x2="70%" y2="95%" stroke="oklch(0.75 0.005 240)" strokeWidth="4" />

              {/* Route path connecting stops */}
              {stops.length > 0 && (
                <polyline
                  points={`10%,50% ${stops.map((s) => `${s.x}%,${s.y}%`).join(" ")}`}
                  fill="none"
                  stroke="oklch(0.65 0.2 145)"
                  strokeWidth="3"
                  strokeDasharray="8,4"
                  className="animate-dash"
                />
              )}
            </svg>

            {/* Road closure warning - clickable */}
            <button
              onClick={onTrafficWarningClick}
              className="absolute left-[45%] top-[38%] flex items-center gap-1 rounded bg-destructive/90 px-2 py-1 text-xs text-destructive-foreground hover:bg-destructive transition-colors cursor-pointer"
            >
              <AlertTriangle className="h-3 w-3" />
              <span>Road Closure</span>
            </button>

            {/* Depot marker */}
            <div className="absolute left-[10%] top-[50%] -translate-x-1/2 -translate-y-1/2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary shadow-lg">
                <Truck className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap text-xs font-medium">
                Depot
              </span>
            </div>

            {/* Route stops */}
            {stops.map((stop, index) => (
              <div
                key={stop.id}
                className="absolute cursor-pointer transition-all duration-200 hover:scale-110 hover:z-10"
                style={{ left: `${stop.x}%`, top: `${stop.y}%`, transform: "translate(-50%, -50%)" }}
                onClick={() => onStopSelect(stop.id)}
                onMouseEnter={() => setHoveredStop(stop.id)}
                onMouseLeave={() => setHoveredStop(null)}
              >
                <div
                  className={cn(
                    "relative flex h-8 w-8 items-center justify-center rounded-full font-bold shadow-md transition-all",
                    statusColors[stop.status],
                  )}
                >
                  {stop.status === "completed" ? "✓" : index + 1}
                </div>

                {/* Tooltip */}
                {hoveredStop === stop.id && (
                  <div className="absolute left-1/2 top-full z-20 mt-2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-card p-3 shadow-xl border animate-in fade-in zoom-in-95 duration-200">
                    <p className="font-semibold text-foreground">{stop.name}</p>
                    <p className="text-xs text-muted-foreground">{stop.address}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <Badge variant="outline" className="text-xs">
                        {stop.containerSize}
                      </Badge>
                      <span className="text-xs text-muted-foreground">ETA: {stop.eta}</span>
                    </div>
                    <div className="mt-2 flex items-center gap-2 text-xs">
                      <span className="text-muted-foreground">{stop.distanceFromPrev}</span>
                      <span className="text-muted-foreground">•</span>
                      <span className="text-muted-foreground">{stop.travelTime}</span>
                    </div>
                    {stop.notes && <p className="mt-2 text-xs text-accent">{stop.notes}</p>}
                    {stop.trafficNotes && (
                      <p className="mt-1 text-xs text-amber-600 flex items-center gap-1">
                        <AlertTriangle className="h-3 w-3" />
                        {stop.trafficNotes}
                      </p>
                    )}
                    <p className="mt-2 text-xs text-primary font-medium">Click for details</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="absolute bottom-4 left-4 rounded-lg bg-card/95 p-3 shadow-sm z-10">
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-primary" />
                <span>Depot</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-accent" />
                <span>Completed</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-muted" />
                <span>Pending</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-0.5 w-4 border-t-2 border-dashed border-accent" />
                <span>Route Path</span>
              </div>
            </div>
          </div>

          {/* Selected Truck Badge */}
          {selectedTruck && (
            <div className="absolute right-4 top-4 z-10">
              <Badge className="bg-primary text-primary-foreground">
                <Truck className="mr-1 h-3 w-3" />
                Truck {selectedTruck}
              </Badge>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
