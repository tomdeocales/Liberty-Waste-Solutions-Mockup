"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Sparkles, RefreshCw, Send, Clock, Fuel, Route, Eye, ChevronDown, ChevronUp } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import type { StopData } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

interface AIRecommendationsProps {
  stops: StopData[]
  metrics: { distance: number; duration: string; fuelCost: number }
  onReoptimize: () => void
  onAssign: () => void
  isOptimizing: boolean
}

export function AIRecommendations({ stops, metrics, onReoptimize, onAssign, isOptimizing }: AIRecommendationsProps) {
  const { toast } = useToast()
  const [showAlternate, setShowAlternate] = useState(false)
  const [expandedStop, setExpandedStop] = useState<string | null>(null)

  const handleSimulate = () => {
    toast({
      title: "Simulation Complete",
      description: "Estimated savings: 12 miles, 28 mins, $18.50 fuel. View details in the optimization panel.",
    })
  }

  const handleApplyAlternate = () => {
    setShowAlternate(false)
    toast({
      title: "Alternate Route Applied",
      description: "Route B has been applied. This avoids the Elm St closure.",
    })
  }

  return (
    <Card className="h-full border-0 shadow-sm overflow-hidden flex flex-col">
      <CardHeader className="pb-3 shrink-0">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-base font-semibold">
            <Sparkles className="h-4 w-4 text-accent" />
            AI Recommended Plan
          </CardTitle>
          <Badge className="bg-accent/10 text-accent">Optimized</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4 flex-1 overflow-y-auto px-2 pt-2">
        {/* Metrics */}
        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-lg bg-secondary/50 p-3 text-center">
            <Route className="mx-auto h-5 w-5 text-accent" />
            <p className="mt-1 text-lg font-bold">{metrics.distance} mi</p>
            <p className="text-xs text-muted-foreground">Total Distance</p>
          </div>
          <div className="rounded-lg bg-secondary/50 p-3 text-center">
            <Clock className="mx-auto h-5 w-5 text-accent" />
            <p className="mt-1 text-lg font-bold">{metrics.duration}</p>
            <p className="text-xs text-muted-foreground">Est. Duration</p>
          </div>
          <div className="rounded-lg bg-secondary/50 p-3 text-center">
            <Fuel className="mx-auto h-5 w-5 text-accent" />
            <p className="mt-1 text-lg font-bold">${metrics.fuelCost}</p>
            <p className="text-xs text-muted-foreground">Fuel Cost</p>
          </div>
        </div>

        {/* Route Sequence */}
        <div>
          <h4 className="mb-2 text-sm font-medium">Route Sequence</h4>
          <div className="space-y-2">
            {stops.map((stop, index) => (
              <div key={stop.id}>
                <button
                  onClick={() => setExpandedStop(expandedStop === stop.id ? null : stop.id)}
                  className={cn(
                    "w-full flex items-center gap-3 rounded-lg border border-border bg-secondary/30 p-2 text-left transition-all hover:bg-secondary/50",
                    stop.status === "completed" && "opacity-60",
                    stop.status === "in-progress" && "ring-1 ring-primary",
                  )}
                >
                  <div
                    className={cn(
                      "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                      stop.status === "completed"
                        ? "bg-accent text-accent-foreground"
                        : stop.status === "in-progress"
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground",
                    )}
                  >
                    {stop.status === "completed" ? "✓" : index + 1}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{stop.name}</p>
                    <p className="truncate text-xs text-muted-foreground">{stop.containerSize}</p>
                  </div>
                  <span className="shrink-0 text-xs text-muted-foreground">{stop.eta}</span>
                  {expandedStop === stop.id ? (
                    <ChevronUp className="h-4 w-4 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-muted-foreground" />
                  )}
                </button>

                {/* Expanded details */}
                {expandedStop === stop.id && (
                  <div className="mt-1 ml-9 rounded-lg bg-muted/50 p-2 text-xs space-y-1 animate-in slide-in-from-top-2 duration-200">
                    <p>
                      <span className="text-muted-foreground">Distance: </span>
                      {stop.distanceFromPrev} ({stop.travelTime})
                    </p>
                    <p>
                      <span className="text-muted-foreground">Unload: </span>
                      {stop.unloadTime}
                    </p>
                    {stop.trafficNotes && <p className="text-amber-600">{stop.trafficNotes}</p>}
                    {stop.notes && <p className="text-accent">{stop.notes}</p>}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-2 pt-2">
          <Button
            className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
            onClick={onReoptimize}
            disabled={isOptimizing}
          >
            {isOptimizing ? (
              <>
                <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <RefreshCw className="mr-2 h-4 w-4" />
                Re-optimize Routes
              </>
            )}
          </Button>
          <Button variant="outline" className="w-full bg-transparent" onClick={onAssign}>
            <Send className="mr-2 h-4 w-4" />
            Send to Driver
          </Button>
          <div className="grid grid-cols-2 gap-2">
            <Button variant="ghost" size="sm" className="text-xs" onClick={() => setShowAlternate(!showAlternate)}>
              <Eye className="mr-1 h-3 w-3" />
              {showAlternate ? "Hide" : "View"} Alternate
            </Button>
            <Button variant="ghost" size="sm" className="text-xs" onClick={handleSimulate}>
              <Send className="mr-1 h-3 w-3" />
              Simulate
            </Button>
          </div>
        </div>

        {/* Alternate Plan */}
        {showAlternate && (
          <div className="rounded-lg border border-dashed border-border bg-muted/50 p-3 animate-in slide-in-from-top-2 duration-200">
            <p className="text-sm font-medium">Alternate Route B</p>
            <p className="mt-1 text-xs text-muted-foreground">+3 miles, -15 mins (avoids Elm St closure)</p>
            <div className="mt-2 flex items-center gap-2">
              <Badge variant="outline" className="text-xs">
                Fewer delays
              </Badge>
              <Badge variant="outline" className="text-xs">
                Lower risk
              </Badge>
            </div>
            <Button
              variant="link"
              size="sm"
              className="mt-2 h-auto p-0 text-xs text-accent"
              onClick={handleApplyAlternate}
            >
              Apply this route
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
