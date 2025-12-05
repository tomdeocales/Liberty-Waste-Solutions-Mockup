"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Clock, Star, AlertTriangle, Fuel, Award } from "lucide-react"
import { cn } from "@/lib/utils"
import type { TruckData } from "@/lib/mock-data"

interface TruckSelectorProps {
  trucks: TruckData[]
  selectedTruck: string | null
  onSelect: (truckId: string) => void
}

const statusStyles: Record<string, string> = {
  Active: "bg-accent/10 text-accent border-accent/20",
  "En Route": "bg-primary/10 text-primary border-primary/20",
  Idle: "bg-muted text-muted-foreground border-muted",
  Maintenance: "bg-destructive/10 text-destructive border-destructive/20",
}

export function TruckSelector({ trucks, selectedTruck, onSelect }: TruckSelectorProps) {
  return (
    <Card className="h-full border-0 shadow-sm overflow-hidden flex flex-col">
      <CardHeader className="pb-3 shrink-0">
        <CardTitle className="text-base font-semibold">Available Trucks</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 flex-1 overflow-y-auto px-2 pt-2">
        <TooltipProvider>
          {trucks.map((truck) => (
            <Tooltip key={truck.id}>
              <TooltipTrigger asChild>
                <button
                  onClick={() => truck.status !== "Maintenance" && onSelect(truck.id)}
                  disabled={truck.status === "Maintenance"}
                  className={cn(
                    "w-full rounded-lg border p-3 text-left transition-all",
                    truck.status === "Maintenance" && "opacity-50 cursor-not-allowed",
                    selectedTruck === truck.id
                      ? "border-accent bg-accent/5 ring-1 ring-accent"
                      : "border-border bg-secondary/50 hover:border-accent/50",
                  )}
                >
                  {/* Header row with truck ID and driver info */}
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-lg font-bold transition-colors shrink-0",
                        selectedTruck === truck.id
                          ? "bg-accent text-accent-foreground"
                          : "bg-primary text-primary-foreground",
                      )}
                    >
                      {truck.id}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">{truck.driver}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <div className="flex items-center gap-0.5">
                          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                          <span className="text-xs text-muted-foreground">{truck.rating}</span>
                        </div>
                        <span className="text-xs text-muted-foreground">•</span>
                        <span className="text-xs text-muted-foreground">{truck.capacity}</span>
                        <span className="text-xs text-muted-foreground">•</span>
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {truck.shiftHoursRemaining}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Status badge row */}
                  <div className="mt-2">
                    <Badge variant="outline" className={cn("w-fit", statusStyles[truck.status])}>
                      {truck.status}
                    </Badge>
                  </div>

                  {/* Certifications */}
                  {truck.certifications.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {truck.certifications.slice(0, 2).map((cert) => (
                        <Badge key={cert} variant="outline" className="text-xs py-0 gap-1">
                          <Award className="h-2.5 w-2.5" />
                          {cert}
                        </Badge>
                      ))}
                      {truck.certifications.length > 2 && (
                        <Badge variant="outline" className="text-xs py-0">
                          +{truck.certifications.length - 2}
                        </Badge>
                      )}
                    </div>
                  )}

                  {/* Load and Fuel bars */}
                  <div className="mt-3 space-y-2">
                    <div>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>Load</span>
                        <span>{truck.load}%</span>
                      </div>
                      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                        <div
                          className={cn(
                            "h-full rounded-full transition-all",
                            truck.load > 80 ? "bg-destructive" : "bg-accent",
                          )}
                          style={{ width: `${truck.load}%` }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Fuel className="h-3 w-3" />
                          Fuel
                        </span>
                        <span>{truck.fuelLevel}%</span>
                      </div>
                      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                        <div
                          className={cn(
                            "h-full rounded-full transition-all",
                            truck.fuelLevel < 30 ? "bg-destructive" : "bg-primary",
                          )}
                          style={{ width: `${truck.fuelLevel}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Recent issues warning */}
                  {truck.recentIssues && (
                    <div className="mt-2 flex items-center gap-1 text-xs text-amber-600">
                      <AlertTriangle className="h-3 w-3" />
                      {truck.recentIssues}
                    </div>
                  )}
                </button>
              </TooltipTrigger>
              <TooltipContent side="right" className="max-w-xs">
                <div className="space-y-1">
                  <p className="font-medium">{truck.driver}</p>
                  <p className="text-xs">Location: {truck.currentLocation}</p>
                  <p className="text-xs">Last break: {truck.lastBreak}</p>
                  <p className="text-xs">Certs: {truck.certifications.join(", ")}</p>
                </div>
              </TooltipContent>
            </Tooltip>
          ))}
        </TooltipProvider>
      </CardContent>
    </Card>
  )
}
