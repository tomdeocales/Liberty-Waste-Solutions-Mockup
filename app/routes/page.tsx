"use client"

import { useState, useCallback } from "react"
import { SidebarNav } from "@/components/sidebar-nav"
import { TopHeader } from "@/components/top-header"
import { TruckSelector } from "@/components/routes/truck-selector"
import { RouteMap } from "@/components/routes/route-map"
import { AIRecommendations } from "@/components/routes/ai-recommendations"
import { OptimizationModal } from "@/components/modals/optimization-modal"
import { StopDetailModal } from "@/components/modals/stop-detail-modal"
import { TrafficAdvisoryModal } from "@/components/modals/traffic-advisory-modal"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Send, Clock } from "lucide-react"
import { trucksData, stopsData, truckRoutes, simulateOptimization, type OptimizationResult, type StopData } from "@/lib/mock-data"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"
import { AuthGate } from "@/components/auth/auth-gate"

export default function RoutePlannerPage() {
  const { toast } = useToast()
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [selectedTruck, setSelectedTruck] = useState<string | null>("201")
  const [stops, setStops] = useState(trucksData.find(t => t.id === "201") ? truckRoutes["201"] : stopsData)
  const [selectedStop, setSelectedStop] = useState<StopData | null>(null)
  // Store truck position to keep it fixed during optimization
  const [truckPosition, setTruckPosition] = useState<{ x: number; y: number } | null>(null)

  // Update stops when truck selection changes
  const handleTruckSelect = useCallback((truckId: string) => {
    setSelectedTruck(truckId)
    // Load the specific route for this truck
    const truckStops = truckRoutes[truckId] || stopsData
    setStops(truckStops)
    // IMPORTANT: Reset truck position so each truck calculates its own position
    setTruckPosition(null)
  }, [])

  // Modal states
  const [isOptimizing, setIsOptimizing] = useState(false)
  const [optimizationResult, setOptimizationResult] = useState<OptimizationResult | null>(null)
  const [showOptimizationModal, setShowOptimizationModal] = useState(false)
  const [showAssignModal, setShowAssignModal] = useState(false)
  const [showStopModal, setShowStopModal] = useState(false)
  const [showTrafficModal, setShowTrafficModal] = useState(false)

  // Metrics state
  const [metrics, setMetrics] = useState({
    distance: 42,
    duration: "3.5 hrs",
    fuelCost: 48,
  })

  const handleReoptimize = useCallback(() => {
    setIsOptimizing(true)
    setShowOptimizationModal(true)

    // Simulate AI optimization
    setTimeout(() => {
      const result = simulateOptimization()
      setOptimizationResult(result)
      setIsOptimizing(false)
    }, 2500)
  }, [])

  const handleApplyOptimization = useCallback(() => {
    if (!optimizationResult?.improved) return

    // Reorder stops to simulate optimization (keep geographic positions!)
    const optimized = [...stops].sort(() => Math.random() - 0.5)

    // Update only the sequence and ETAs, NOT the map positions
    const reoptimized = optimized.map((stop, i) => {
      const hour = 8 + Math.floor(i * 0.75)
      const minute = (i * 15) % 60
      return {
        ...stop,
        // Keep original x, y positions - buildings don't move!
        eta: `${hour}:${String(minute).padStart(2, "0")} AM`,
      }
    })

    setStops(reoptimized)
    setMetrics({
      distance: optimizationResult.newDistance,
      duration: optimizationResult.newDuration,
      fuelCost: optimizationResult.newFuel,
    })
    setShowOptimizationModal(false)
    setOptimizationResult(null)

    toast({
      title: "Route Optimized",
      description: `Efficiency improved by ${optimizationResult.savingsPercent}%.Saved ${optimizationResult.originalDistance - optimizationResult.newDistance} miles.`,
    })
  }, [optimizationResult, stops, toast])

  const handleAssignDriver = useCallback(() => {
    if (!selectedTruck) return

    const truck = trucksData.find(t => t.id === selectedTruck)
    setShowAssignModal(false)

    toast({
      title: "Route Sent Successfully",
      description: `Route sent to ${truck?.driver || 'driver'} (Truck ${selectedTruck}). Driver will receive notification shortly.`,
    })
  }, [selectedTruck, toast])

  const handleStopSelect = useCallback(
    (stopId: string) => {
      const stop = stops.find((s) => s.id === stopId) || null
      setSelectedStop(stop)
      setShowStopModal(true)
    },
    [stops],
  )

  const handleReroute = useCallback(() => {
    setShowTrafficModal(false)
    toast({
      title: "Route Updated",
      description: "Alternate route via Oak St bypass has been applied. ETA updated.",
    })
  }, [toast])

  return (
    <AuthGate>
      <div className="min-h-screen bg-background">
        <SidebarNav mobileOpen={mobileNavOpen} onMobileClose={() => setMobileNavOpen(false)} />
        <div className="lg:ml-64 transition-[margin] duration-300">
          <TopHeader onMenuToggle={() => setMobileNavOpen(true)} />
          <main className="p-4 lg:p-6">
            {/* Page Header */}
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground">Route Planner</h1>
              <p className="text-sm text-muted-foreground">Optimize and assign routes with AI-powered recommendations</p>
            </div>

            {/* Main Content */}
            <div className="grid gap-6 lg:h-[calc(100vh-180px)] lg:grid-cols-[280px_1fr_320px]">
              {/* Left Panel - Truck Selection */}
              <TruckSelector trucks={trucksData} selectedTruck={selectedTruck} onSelect={handleTruckSelect} />

              {/* Center - Map */}
              <RouteMap
                selectedTruck={selectedTruck}
                stops={stops}
                onStopSelect={handleStopSelect}
                onTrafficWarningClick={() => setShowTrafficModal(true)}
                fixedTruckPosition={truckPosition}
                onTruckPositionCalculated={setTruckPosition}
              />

              {/* Right Panel - AI Recommendations */}
              <AIRecommendations
                stops={stops}
                metrics={metrics}
                onReoptimize={handleReoptimize}
                onAssign={() => setShowAssignModal(true)}
                isOptimizing={isOptimizing}
              />
            </div>
          </main>
        </div>

        {/* Modals */}
        <OptimizationModal
          open={showOptimizationModal}
          onOpenChange={setShowOptimizationModal}
          isOptimizing={isOptimizing}
          result={optimizationResult}
          onApply={handleApplyOptimization}
          onCancel={() => {
            setShowOptimizationModal(false)
            setOptimizationResult(null)
          }}
        />

        {/* Send to Driver Modal */}
        <Dialog open={showAssignModal} onOpenChange={setShowAssignModal}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Send className="h-5 w-5 text-primary" />
                Send Route to Driver
              </DialogTitle>
              <DialogDescription>
                Confirm sending the optimized route to the driver's mobile device.
              </DialogDescription>
            </DialogHeader>

            {selectedTruck && (() => {
              const truck = trucksData.find(t => t.id === selectedTruck)
              if (!truck) return null

              return (
                <div className="space-y-4">
                  {/* Current Driver Info */}
                  <div className="rounded-lg border border-border bg-secondary/30 p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold">
                        {truck.id}
                      </div>
                      <div>
                        <p className="font-semibold">{truck.driver}</p>
                        <p className="text-sm text-muted-foreground">Truck {truck.id}</p>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span>{truck.shiftHoursRemaining} remaining</span>
                      </div>
                      <Badge variant="outline" className={cn(
                        truck.status === "Active" && "bg-accent/10 text-accent"
                      )}>
                        {truck.status}
                      </Badge>
                    </div>
                  </div>

                  {/* Route Summary */}
                  <div className="rounded-lg border border-dashed border-border bg-muted/50 p-3">
                    <p className="text-sm font-medium mb-2">Route Summary</p>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <div className="flex justify-between">
                        <span>Total Stops:</span>
                        <span className="font-medium text-foreground">{stops.length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Distance:</span>
                        <span className="font-medium text-foreground">{metrics.distance} miles</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Est. Duration:</span>
                        <span className="font-medium text-foreground">{metrics.duration}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Fuel Cost:</span>
                        <span className="font-medium text-foreground">${metrics.fuelCost}</span>
                      </div>
                    </div>
                  </div>

                  {/* Info message */}
                  <div className="flex items-start gap-2 text-sm text-muted-foreground">
                    <Send className="h-4 w-4 mt-0.5 shrink-0" />
                    <p>The driver will receive a push notification with the updated route plan on their mobile device.</p>
                  </div>
                </div>
              )
            })()}

            <DialogFooter>
              <Button variant="outline" onClick={() => setShowAssignModal(false)}>
                Cancel
              </Button>
              <Button
                className="bg-accent text-accent-foreground hover:bg-accent/90"
                onClick={handleAssignDriver}
              >
                <Send className="mr-2 h-4 w-4" />
                Send to Driver
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <StopDetailModal
          open={showStopModal}
          onOpenChange={setShowStopModal}
          stop={selectedStop}
          onEditInstructions={() => {
            setShowStopModal(false)
            toast({
              title: "Edit Mode",
              description: "Stop instructions editor opened.",
            })
          }}
          onNavigate={() => {
            toast({
              title: "Navigation Started",
              description: `Directions to ${selectedStop?.name} opened in maps.`,
            })
          }}
        />

        <TrafficAdvisoryModal
          open={showTrafficModal}
          onOpenChange={setShowTrafficModal}
          onReroute={handleReroute}
          onDismiss={() => {
            setShowTrafficModal(false)
            toast({
              title: "Advisory Dismissed",
              description: "You can view traffic alerts from the notifications panel.",
            })
          }}
        />
      </div>
    </AuthGate>
  )
}
