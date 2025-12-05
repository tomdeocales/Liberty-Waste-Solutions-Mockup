"use client"

import { useState, useEffect } from "react"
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
  fixedTruckPosition?: { x: number; y: number } | null
  onTruckPositionCalculated?: (position: { x: number; y: number }) => void
}

const statusColors = {
  pending: "bg-muted text-muted-foreground",
  "in-progress": "bg-primary text-primary-foreground animate-pulse",
  completed: "bg-accent text-accent-foreground",
  skipped: "bg-destructive text-destructive-foreground",
}

export function RouteMap({ selectedTruck, stops, onStopSelect, onTrafficWarningClick, fixedTruckPosition, onTruckPositionCalculated }: RouteMapProps) {
  const [hoveredStop, setHoveredStop] = useState<string | null>(null)
  const [zoom, setZoom] = useState(1)
  const [mapCenter, setMapCenter] = useState({ x: 0, y: 0 })
  const [isAnimating, setIsAnimating] = useState(false)

  // Animate map to center on route when truck is selected
  useEffect(() => {
    if (selectedTruck && stops.length > 0) {
      // Calculate center point of all stops
      const centerX = stops.reduce((sum, stop) => sum + stop.x, 0) / stops.length
      const centerY = stops.reduce((sum, stop) => sum + stop.y, 0) / stops.length

      // Trigger animation
      setIsAnimating(true)
      setMapCenter({ x: centerX - 50, y: centerY - 50 }) // Offset to center in viewport

      // Reset animation flag after transition
      setTimeout(() => setIsAnimating(false), 600)
    } else {
      // Reset to default view when no truck selected
      setMapCenter({ x: 0, y: 0 })
    }
  }, [selectedTruck, stops])

  // Handle zoom in
  const handleZoomIn = () => {
    setZoom((z) => Math.min(z + 0.2, 3))
  }

  // Handle zoom out
  const handleZoomOut = () => {
    setZoom((z) => Math.max(z - 0.2, 0.5))
  }

  // Handle reset/fit view
  const handleResetView = () => {
    setZoom(1)
    setMapCenter({ x: 0, y: 0 })
  }

  return (
    <Card className="h-full border-0 shadow-sm">
      <CardContent className="h-full p-4">
        <div className="relative h-full min-h-[600px] overflow-hidden rounded-lg bg-secondary">
          {/* Zoom controls */}
          <div className="absolute top-4 left-4 z-20 flex flex-col gap-1">
            <Button
              size="icon"
              variant="secondary"
              className="h-8 w-8 shadow-md hover:shadow-lg"
              onClick={handleZoomIn}
              title="Zoom In"
            >
              <ZoomIn className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="secondary"
              className="h-8 w-8 shadow-md hover:shadow-lg"
              onClick={handleZoomOut}
              title="Zoom Out"
            >
              <ZoomOut className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="secondary"
              className="h-8 w-8 shadow-md hover:shadow-lg"
              onClick={handleResetView}
              title="Reset View"
            >
              <Maximize2 className="h-4 w-4" />
            </Button>
          </div>

          {/* Zoom level indicator */}
          <div className="absolute bottom-4 right-4 z-20 rounded-lg bg-secondary/90 px-3 py-1 text-xs font-medium shadow-md backdrop-blur-sm">
            {Math.round(zoom * 100)}%
          </div>

          {/* Map content with zoom and pan */}
          <div
            className={cn(
              "absolute inset-0 pointer-events-none",
              isAnimating ? "transition-all duration-700 ease-out" : "transition-transform duration-200"
            )}
            style={{
              transform: `scale(${zoom}) translate(${-mapCenter.x}%, ${-mapCenter.y}%)`,
              transformOrigin: "center"
            }}
          >
            {/* Realistic City Map */}
            <svg className="absolute inset-0 h-full w-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                {/* Subtle texture pattern for map background */}
                <pattern id="mapTexture" width="100" height="100" patternUnits="userSpaceOnUse">
                  <rect width="100" height="100" fill="oklch(0.96 0.005 240)" />
                  <circle cx="10" cy="10" r="0.5" fill="oklch(0.92 0.005 240)" opacity="0.3" />
                  <circle cx="50" cy="50" r="0.5" fill="oklch(0.92 0.005 240)" opacity="0.3" />
                  <circle cx="90" cy="90" r="0.5" fill="oklch(0.92 0.005 240)" opacity="0.3" />
                </pattern>

                {/* Park pattern */}
                <pattern id="parkPattern" width="8" height="8" patternUnits="userSpaceOnUse">
                  <rect width="8" height="8" fill="oklch(0.85 0.08 140)" />
                  <circle cx="2" cy="2" r="0.8" fill="oklch(0.75 0.12 140)" opacity="0.4" />
                  <circle cx="6" cy="6" r="0.8" fill="oklch(0.75 0.12 140)" opacity="0.4" />
                </pattern>
              </defs>

              {/* Base map texture */}
              <rect width="100%" height="100%" fill="url(#mapTexture)" />

              {/* Water feature - River */}
              <path
                d="M 0 75 Q 20 78, 40 75 T 80 73 L 100 72 L 100 85 Q 80 87, 60 85 T 20 88 L 0 90 Z"
                fill="oklch(0.75 0.08 220)"
                opacity="0.3"
              />
              <text x="85%" y="80%" fontSize="8" fill="oklch(0.5 0.08 220)" opacity="0.6" fontStyle="italic">
                Liberty River
              </text>

              {/* Parks and green spaces */}
              <rect x="15%" y="15%" width="12%" height="10%" rx="2" fill="url(#parkPattern)" opacity="0.6" />
              <text x="17%" y="21%" fontSize="7" fill="oklch(0.4 0.12 140)" fontWeight="500">
                Central Park
              </text>

              <ellipse cx="75%" cy="55%" rx="8%" ry="6%" fill="url(#parkPattern)" opacity="0.6" />
              <text x="71%" y="56%" fontSize="7" fill="oklch(0.4 0.12 140)" fontWeight="500">
                Oak Park
              </text>

              {/* Neighborhood zones with subtle backgrounds */}
              <rect x="5%" y="5%" width="35%" height="30%" fill="oklch(0.88 0.01 250)" opacity="0.3" rx="3" />
              <text x="8%" y="10%" fontSize="9" fill="oklch(0.4 0.03 250)" fontWeight="600" opacity="0.7">
                DOWNTOWN
              </text>

              <rect x="60%" y="10%" width="35%" height="25%" fill="oklch(0.88 0.01 30)" opacity="0.3" rx="3" />
              <text x="63%" y="15%" fontSize="9" fill="oklch(0.4 0.03 30)" fontWeight="600" opacity="0.7">
                INDUSTRIAL DISTRICT
              </text>

              <rect x="10%" y="60%" width="40%" height="25%" fill="oklch(0.88 0.01 140)" opacity="0.2" rx="3" />
              <text x="13%" y="65%" fontSize="9" fill="oklch(0.4 0.03 140)" fontWeight="600" opacity="0.7">
                RESIDENTIAL
              </text>

              {/* Major highways/arterials - thicker roads */}
              <line x1="0%" y1="40%" x2="100%" y2="40%" stroke="oklch(0.7 0.005 240)" strokeWidth="6" opacity="0.8" />
              <text x="2%" y="38%" fontSize="8" fill="oklch(0.5 0.005 240)" fontWeight="500">
                Highway 101
              </text>

              <line x1="50%" y1="0%" x2="50%" y2="100%" stroke="oklch(0.7 0.005 240)" strokeWidth="6" opacity="0.8" />
              <text x="51%" y="8%" fontSize="8" fill="oklch(0.5 0.005 240)" fontWeight="500">
                Main Street
              </text>

              {/* Secondary roads */}
              <line x1="0%" y1="25%" x2="100%" y2="25%" stroke="oklch(0.78 0.005 240)" strokeWidth="4" opacity="0.7" />
              <text x="2%" y="23%" fontSize="7" fill="oklch(0.55 0.005 240)">
                Oak Avenue
              </text>

              <line x1="0%" y1="60%" x2="100%" y2="60%" stroke="oklch(0.78 0.005 240)" strokeWidth="4" opacity="0.7" />
              <text x="2%" y="58%" fontSize="7" fill="oklch(0.55 0.005 240)">
                Elm Street
              </text>

              <line x1="25%" y1="0%" x2="25%" y2="100%" stroke="oklch(0.78 0.005 240)" strokeWidth="4" opacity="0.7" />
              <text x="26%" y="8%" fontSize="7" fill="oklch(0.55 0.005 240)">
                1st Ave
              </text>

              <line x1="75%" y1="0%" x2="75%" y2="100%" stroke="oklch(0.78 0.005 240)" strokeWidth="4" opacity="0.7" />
              <text x="76%" y="8%" fontSize="7" fill="oklch(0.55 0.005 240)">
                Industrial Blvd
              </text>

              {/* Smaller streets - more dense grid */}
              <line x1="0%" y1="50%" x2="100%" y2="50%" stroke="oklch(0.82 0.005 240)" strokeWidth="2.5" opacity="0.6" />
              <line x1="0%" y1="70%" x2="100%" y2="70%" stroke="oklch(0.82 0.005 240)" strokeWidth="2.5" opacity="0.6" />
              <line x1="0%" y1="80%" x2="100%" y2="80%" stroke="oklch(0.82 0.005 240)" strokeWidth="2" opacity="0.5" />
              <line x1="0%" y1="35%" x2="100%" y2="35%" stroke="oklch(0.82 0.005 240)" strokeWidth="2" opacity="0.5" />
              <line x1="0%" y1="55%" x2="100%" y2="55%" stroke="oklch(0.82 0.005 240)" strokeWidth="2" opacity="0.5" />
              <line x1="35%" y1="0%" x2="35%" y2="100%" stroke="oklch(0.82 0.005 240)" strokeWidth="2.5" opacity="0.6" />
              <line x1="65%" y1="0%" x2="65%" y2="100%" stroke="oklch(0.82 0.005 240)" strokeWidth="2.5" opacity="0.6" />
              <line x1="85%" y1="0%" x2="85%" y2="100%" stroke="oklch(0.82 0.005 240)" strokeWidth="2.5" opacity="0.6" />
              <line x1="15%" y1="0%" x2="15%" y2="100%" stroke="oklch(0.82 0.005 240)" strokeWidth="2" opacity="0.5" />
              <line x1="40%" y1="0%" x2="40%" y2="100%" stroke="oklch(0.82 0.005 240)" strokeWidth="2" opacity="0.5" />
              <line x1="60%" y1="0%" x2="60%" y2="100%" stroke="oklch(0.82 0.005 240)" strokeWidth="2" opacity="0.5" />
              <line x1="90%" y1="0%" x2="90%" y2="100%" stroke="oklch(0.82 0.005 240)" strokeWidth="2" opacity="0.5" />

              {/* Highway interchange */}
              <ellipse cx="50%" cy="40%" rx="3%" ry="2%" fill="oklch(0.7 0.005 240)" opacity="0.4" />

              {/* Building blocks in downtown */}
              <rect x="8%" y="8%" width="3%" height="2%" fill="oklch(0.8 0.005 240)" opacity="0.3" />
              <rect x="12%" y="8%" width="2.5%" height="2.5%" fill="oklch(0.8 0.005 240)" opacity="0.3" />
              <rect x="8%" y="11%" width="2%" height="1.5%" fill="oklch(0.8 0.005 240)" opacity="0.3" />
              <rect x="11%" y="11.5%" width="2.5%" height="2%" fill="oklch(0.8 0.005 240)" opacity="0.3" />

              {/* Industrial buildings */}
              <rect x="70%" y="15%" width="4%" height="3%" fill="oklch(0.75 0.005 240)" opacity="0.25" />
              <rect x="75%" y="15%" width="3.5%" height="2.5%" fill="oklch(0.75 0.005 240)" opacity="0.25" />
              <rect x="80%" y="16%" width="4%" height="3.5%" fill="oklch(0.75 0.005 240)" opacity="0.25" />

              {/* Route path connecting stops - enhanced with glow effect */}
              {stops.length > 0 && (
                <>
                  {/* Glow effect */}
                  <polyline
                    points={`10%,50% ${stops.map((s) => `${s.x}%,${s.y}%`).join(" ")}`}
                    fill="none"
                    stroke="oklch(0.65 0.2 145)"
                    strokeWidth="8"
                    opacity="0.2"
                    filter="blur(4px)"
                  />
                  {/* Main route line */}
                  <polyline
                    points={`10%,50% ${stops.map((s) => `${s.x}%,${s.y}%`).join(" ")}`}
                    fill="none"
                    stroke="oklch(0.65 0.2 145)"
                    strokeWidth="3.5"
                    strokeDasharray="8,4"
                    strokeLinecap="round"
                  />
                </>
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

            {/* Depot marker with selected truck indicator */}
            <div className="absolute left-[10%] top-[50%] -translate-x-1/2 -translate-y-1/2">
              <div className={cn(
                "flex h-10 w-10 items-center justify-center rounded-full shadow-lg transition-all",
                selectedTruck ? "bg-accent ring-4 ring-accent/30" : "bg-primary"
              )}>
                <Truck className={cn(
                  "h-5 w-5",
                  selectedTruck ? "text-accent-foreground" : "text-primary-foreground"
                )} />
              </div>
              {/* Pulse animation when truck is selected */}
              {selectedTruck && (
                <div className="absolute inset-0 -z-10 animate-ping">
                  <div className="h-10 w-10 rounded-full bg-accent opacity-20" />
                </div>
              )}
              <span className="absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap text-xs font-medium">
                {selectedTruck ? `Depot` : "Depot"}
              </span>
            </div>

            {/* Active Truck Icon - shows current position on route */}
            {selectedTruck && stops.length > 0 && (() => {
              // Use fixed position if provided (during optimization)
              if (fixedTruckPosition) {
                return (
                  <div
                    className="absolute transition-all duration-700 ease-out z-20"
                    style={{
                      left: `${fixedTruckPosition.x}%`,
                      top: `${fixedTruckPosition.y}%`,
                      transform: "translate(-50%, -50%)"
                    }}
                  >
                    <div className="relative">
                      {/* Truck icon with strong visual presence */}
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent shadow-xl ring-4 ring-accent/40 animate-pulse">
                        <Truck className="h-6 w-6 text-accent-foreground" />
                      </div>
                      {/* Pulsing ring effect */}
                      <div className="absolute inset-0 -z-10 animate-ping">
                        <div className="h-12 w-12 rounded-full bg-accent opacity-30" />
                      </div>
                      {/* Label */}
                      <div className="absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-accent px-2 py-1 text-xs font-bold text-accent-foreground shadow-lg">
                        Truck {selectedTruck}
                      </div>
                    </div>
                  </div>
                )
              }

              // Calculate position dynamically
              const currentStopIndex = stops.findIndex(s => s.status === "in-progress") !== -1
                ? stops.findIndex(s => s.status === "in-progress")
                : stops.findIndex(s => s.status === "pending")

              if (currentStopIndex === -1) return null

              const currentStop = stops[currentStopIndex]
              const prevStop = currentStopIndex > 0 ? stops[currentStopIndex - 1] : null

              // Position truck between previous and current stop (or from depot to first stop)
              const startX = prevStop ? prevStop.x : 10
              const startY = prevStop ? prevStop.y : 50
              const truckX = startX + (currentStop.x - startX) * 0.4 // 40% of the way to next stop
              const truckY = startY + (currentStop.y - startY) * 0.4

              // Notify parent of calculated position (only once per route change)
              if (onTruckPositionCalculated) {
                setTimeout(() => onTruckPositionCalculated({ x: truckX, y: truckY }), 0)
              }

              return (
                <div
                  className="absolute transition-all duration-700 ease-out z-20"
                  style={{
                    left: `${truckX}%`,
                    top: `${truckY}%`,
                    transform: "translate(-50%, -50%)"
                  }}
                >
                  <div className="relative">
                    {/* Truck icon with strong visual presence */}
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent shadow-xl ring-4 ring-accent/40 animate-pulse">
                      <Truck className="h-6 w-6 text-accent-foreground" />
                    </div>
                    {/* Pulsing ring effect */}
                    <div className="absolute inset-0 -z-10 animate-ping">
                      <div className="h-12 w-12 rounded-full bg-accent opacity-30" />
                    </div>
                    {/* Label */}
                    <div className="absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-accent px-2 py-1 text-xs font-bold text-accent-foreground shadow-lg">
                      Truck {selectedTruck}
                    </div>
                    {/* Direction indicator line to next stop */}
                    <svg className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" width="100" height="100">
                      <line
                        x1="50"
                        y1="50"
                        x2={50 + (currentStop.x - truckX) * 2}
                        y2={50 + (currentStop.y - truckY) * 2}
                        stroke="oklch(0.65 0.2 145)"
                        strokeWidth="2"
                        strokeDasharray="4,4"
                        opacity="0.5"
                      />
                    </svg>
                  </div>
                </div>
              )
            })()}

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
